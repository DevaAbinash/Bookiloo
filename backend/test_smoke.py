"""Run: python test_smoke.py. Temporary DB, no real user data."""
import os, tempfile, sys, re
os.environ['BOOKILOO_DATA']=tempfile.mkdtemp(prefix='bookiloo_smoke_')
os.environ['BOOKILOO_ADMIN_USERNAME']='smoke_admin'
os.environ['BOOKILOO_ADMIN_PASSWORD']='smoke_complex_password_2026'
os.environ['BOOKILOO_DEV_MODE']='1'
from fastapi.testclient import TestClient
import main
import pymupdf as fitz
client=TestClient(main.app)
assert client.get('/api/health').status_code==200
r=client.post('/api/auth/login',json={'username':'smoke_admin','password':'smoke_complex_password_2026'})
assert r.status_code==200,r.text
h={'X-CSRF-Token':r.json()['csrf']}
assert client.get('/api/admin/overview').status_code==200
f=fitz.open();f.new_page().insert_text((75,75),'Physics - Newton laws and forces');pdf=f.tobytes()
form={'title':'Physics 13','description':'Study notes','grade':'13','subject':'Physics','language':'English','category':'Notes','source':'I created it'}
r=client.post('/api/resources',data=form,files={'file':('physics.pdf',pdf,'application/pdf')},headers=h)
assert r.status_code==201,r.text
assert r.json()['status']=='approved'
assert len(client.get('/api/resources?scope=feed').json())==1
assert client.post('/api/resources',data=form,files={'file':('duplicate.pdf',pdf,'application/pdf')},headers=h).status_code==409
assert client.get('/api/admin/users').status_code==200
print('PASS: admin login, admin overview, creator bypass, grade feed, duplicate block, admin list')
# Registration must work without SMTP or development mode.
main.DEV=False
reg=client.post('/api/auth/register',json={'name':'Student User','username':'student_13','email':'student13@example.com','password':'student_secure_2026','grade':13,'language':'Tamil'})
assert reg.status_code==201,reg.text
assert client.post('/api/auth/verify',json={'email':'student13@example.com','code':'123456'}).status_code==404
assert client.post('/api/auth/resend',json={'email':'student13@example.com'}).status_code==404
student=TestClient(main.app)
r=student.post('/api/auth/login',json={'username':'student_13','password':'student_secure_2026'});assert r.status_code==200,r.text
sh={'X-CSRF-Token':r.json()['csrf']}
assert student.get('/api/admin/overview').status_code==403
async def fake_ai(*args):return ('pending','Needs creator review')
main.verify_ollama=fake_ai
f2=fitz.open();f2.new_page().insert_text((75,75),'A new original document');pdf2=f2.tobytes()
r=student.post('/api/resources',data={**form,'language':'Tamil','title':'Student pending'},files={'file':('new.pdf',pdf2,'application/pdf')},headers=sh)
assert r.status_code==201,r.text
rid=r.json()['id'];assert r.json()['status']=='pending'
assert all(d['id']!=rid for d in student.get('/api/resources?scope=explore').json())
assert client.patch(f'/api/admin/resources/{rid}',json={'status':'approved'},headers=h).status_code==200
assert any(d['id']==rid for d in student.get('/api/resources?scope=feed').json())
assert client.patch(f"/api/admin/users/{r.json().get('owner_id','')}/status",json={'status':'banned'},headers=h).status_code==404
print('PASS: registration without SMTP, immediate student login, student role denied admin, pending student document, creator approval and tailored feed')
