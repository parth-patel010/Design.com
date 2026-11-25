import urllib.request
import re

url = "https://www.instagram.com/reel/DetQEWWS1-t/embed/"
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode("utf-8", errors="ignore")

print("Length:", len(html))
pos = html.find("video_url")
print("pos of video_url:", pos)
if pos != -1:
    print("Exact snippet around video_url:")
    print(repr(html[pos-10:pos+150]))
else:
    print("Searching for .mp4:")
    mp4s = re.findall(r'[^\s"\'<>]+\.mp4[^\s"\'<>]*', html)
    print("Found mp4s:", len(mp4s))
    for m in mp4s[:3]:
        print(repr(m[:100]))
