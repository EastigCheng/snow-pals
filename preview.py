"""Fetch only publicly shared RedNote metadata, never sign in."""
import json,re,html,ssl
from html.parser import HTMLParser
from urllib.parse import urlsplit,urljoin
from urllib.request import Request,build_opener,HTTPRedirectHandler
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

def valid(url,image=False):
    p=urlsplit(url)
    hosts=['xhscdn.com','xiaohongshu.com'] if image else ['xiaohongshu.com','rednote.com','xhslink.com']
    return p.scheme=='https' and p.port in (None,443) and not p.username and any(p.hostname==h or p.hostname.endswith('.'+h) for h in hosts)

class Redirect(HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if not valid(newurl,req.image) or '/website-login/' in newurl:
            raise ValueError()
        r=super().redirect_request(req,fp,code,msg,headers,newurl)
        r.image=req.image
        return r

def get(url,image=False):
    if not valid(url,image):raise ValueError()
    req=Request(url,headers={'Accept-Language':'zh-CN','Accept':'image/*' if image else 'text/html'})
    req.image=image
    with build_opener(Redirect).open(req,timeout=7) as r:
        if image and r.headers.get_content_type() not in ['image/png','image/webp','image/jpeg']:raise ValueError()
        return r.read(4000000),r.geturl()

class Meta(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags={}
        self.title=False
    def handle_starttag(self,tag,attrs):
        if tag=='title':self.title=True
        if tag=='meta':
            a=dict(attrs)
            key=a.get('property') or a.get('name')
            if a.get('content'): self.tags.setdefault(key,a['content'])
    def handle_endtag(self,tag):
        if tag=='title':self.title=False
    def handle_data(self,text):
        if self.title:self.tags['title']=text.strip()

def preview(pair):
    i,n=pair
    out={}
    try:
        raw,base=get(n['url'])
        parser=Meta()
        parser.feed(raw.decode('utf-8','ignore'))
        tags=parser.tags
        title=re.sub(r'\s*[-–|]\s*(小红书|REDnote).*$', '',tags.get('og:title') or tags.get('title','')).strip()
        if title and not re.search('^(小红书|REDnote|登录|安全验证|页面不存在|访问异常|笔记不存在)',title,re.I):out['title']=title[:120]
        img=tags.get('og:image') or tags.get('twitter:image')
        if img and not n.get('cover'):
            url=urljoin(base,img).replace('http://','https://',1)
            content,_=get(url,True)
            if 1000<len(content)<4000000:
                path='images/note-'+str(i)+'.'+('jpg' if content.startswith(b'\xff\xd8') else 'png' if content.startswith(b'\x89PNG') else 'webp')
                Path(path).write_bytes(content)
                out['cover']='./'+path
    except Exception:pass
    print('Note',i+1,'title',bool(out.get('title')),'cover',bool(out.get('cover')))
    return n['url'],out

if __name__=='__main__':
    notes=json.loads(Path('data.json').read_text())['notes']
    with ThreadPoolExecutor(4) as pool:
        Path('previews.json').write_text(json.dumps(dict(pool.map(preview,enumerate(notes)))))
