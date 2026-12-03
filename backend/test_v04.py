"""Regression tests using a temporary database and synthetic documents."""
import os, tempfile, sqlite3, asyncio, json
from pathlib import Path
root=tempfile.TemporaryDirectory();os.environ['BOOKILOO_DATA']=root.name
os.environ['BOOKILOO_DEV_MODE']='1';os.environ['BOOKILOO_ADMIN_USERNAME']='admin';os.environ['BOOKILOO_ADMIN_PASSWORD']='private_test_password_123'
# Simulate an existing v0.3 database.
with sqlite3.connect(Path(root.name)/'bookiloo.db') as c:
 c.execute("CREATE TABLE users(id TEXT PRIMARY KEY,name TEXT NOT NULL,username TEXT NOT NULL UNIQUE COLLATE NOCASE,email TEXT NOT NULL UNIQUE COLLATE NOCASE,password_hash TEXT NOT NULL,grade INTEGER NOT NULL,language TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'student',status TEXT NOT NULL DEFAULT 'active',verified INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL)")
 c.execute("INSERT INTO users VALUES('legacy','Legacy User','legacy','legacy@example.invalid','unused',12,'Tamil','student','active',0,'2026-01-01')")
import main
from fastapi.testclient import TestClient
import pymupdf as fitz
with main.conn() as c:
 assert c.execute("SELECT bio,school,leaderboard_opt_in FROM users WHERE id='legacy'").fetchone()[:]==('', '', 0)
main.init()
print('PASS: additive migration and repeated startup preserve existing user')
def login(client,name,pw):
 r=client.post('/api/auth/login',json={'username':name,'password':pw});assert r.status_code==200,r.text
 return {'X-CSRF-Token':r.json()['csrf']},r.json()['user']
a=TestClient(main.app);ah,_=login(a,'admin','private_test_password_123')
def student(name):
 c=TestClient(main.app);pw='test_student_password_123'
 r=c.post('/api/auth/register',json={'name':'Fictional Student','username':name,'email':name+'@example.invalid','password':pw,'grade':13,'language':'English'});assert r.status_code==201,r.text
 h,u=login(c,name,pw);return c,h,u
s,sh,su=student('learner_one');v,vh,vu=student('learner_two');w,wh,wu=student('learner_three')
profile={'grade':13,'language':'English','bio':'I enjoy maths','gender':'Prefer not to say','province':'Eastern','district':'Batticaloa','school':'Fictional School','leaderboard_opt_in':True}
assert s.patch('/api/profile',json={**profile,'district':'Colombo'},headers=sh).status_code==400
assert s.patch('/api/profile',json=profile,headers=sh).status_code==200
u=s.get('/api/auth/me').json()['user'];assert u['school']=='Fictional School' and u['district']=='Batticaloa'
assert all('school' not in x and 'bio' not in x for x in a.get('/api/admin/users').json())
assert v.get('/api/auth/me').json()['user']['school']==''
print('PASS: private optional profile, valid district mapping, no admin list leakage')
def pdf(text):
 with fitz.open() as d:d.new_page().insert_text((72,72),text);return d.tobytes()
form={'title':'Physics','description':'','grade':'13','subject':'Physics','language':'English','category':'Notes','source':'Original'}
def upload(c,h,data,title='Physics'):
 return c.post('/api/resources',data={**form,'title':title},files={'file':('test.pdf',data,'application/pdf')},headers=h)
base=pdf('Boundary document');marker=base.rfind(b'%%EOF');exact=base[:marker]+b' '*(main.MAX_PDF_BYTES-len(base))+base[marker:]
assert len(exact)==main.MAX_PDF_BYTES
r=upload(a,ah,exact);assert r.status_code==201,r.text
assert upload(a,ah,exact+b' ').status_code==413
print('PASS: exactly 10 MB accepted, 10 MB + 1 byte rejected')
async def fake_ai(*args):return 'pending','Test pending'
original=main.verify_ollama;main.verify_ollama=fake_ai
r=upload(s,sh,pdf('Student original one'));assert r.status_code==201,r.text
rid=r.json()['id'];assert v.post(f'/api/resources/{rid}/like',headers=vh).status_code==404
assert a.patch(f'/api/admin/resources/{rid}',json={'status':'approved'},headers=ah).status_code==200
assert s.post(f'/api/resources/{rid}/like',headers=sh).status_code==400
for i in range(2):assert v.post(f'/api/resources/{rid}/like',headers=vh).json()['likes']==1
assert w.post(f'/api/resources/{rid}/like',headers=wh).json()['likes']==2
assert v.delete(f'/api/resources/{rid}/like',headers=vh).json()['likes']==1
rr=v.get('/api/leaderboard?sort=likes').json();assert rr==[{'username':'learner_one','uploads':1,'likes':1}],rr
assert v.get('/api/leaderboard?sort=uploads').json()==rr
assert v.get('/api/resources').json()[0]['likes']==1
assert a.patch(f'/api/admin/users/{wu["id"]}/status',json={'status':'suspended'},headers=ah).status_code==200
assert v.get('/api/leaderboard?sort=likes').json()==[]
assert s.patch('/api/profile',json={**profile,'leaderboard_opt_in':False},headers=sh).status_code==200
assert v.get('/api/leaderboard').json()==[]
assert s.patch('/api/profile',json=profile,headers=sh).status_code==200
assert a.patch(f'/api/admin/resources/{rid}',json={'status':'removed'},headers=ah).status_code==200
assert v.get('/api/leaderboard').json()==[]
print('PASS: unique likes, unlike, no self-likes, approved-only, opt-in, suspended voter and removed material exclusions')
# Mock the model output only, not the decision function.
main.verify_ollama=original
main.extract_pdf_text=lambda *args: ('Physics mechanics motion force Newton law momentum energy displacement velocity acceleration',True,[])
class Result:
 def raise_for_status(self):pass
 def json(self):return {'response':json.dumps({'match':match,'reason':'Synthetic test result'})}
class MockClient:
 def __init__(self,*args,**kwargs):pass
 async def __aenter__(self):return self
 async def __aexit__(self,*args):pass
 async def post(self,*args,**kwargs):return Result()
main.httpx.AsyncClient=MockClient
for match,auto,expected in [(True,True,'approved'),(False,True,'pending'),(None,True,'pending'),(True,False,'pending')]:
 main.AUTO_APPROVE=auto
 result=asyncio.run(main.verify_ollama(b'', 'Physics',13,'English'))
 assert result[0]==expected,result
print('PASS: demo auto approval decision with mocked Ollama, manual fallback otherwise')
