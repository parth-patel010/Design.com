import urllib.request
import json
import os
import re

reels = [
    ("DetQEWWS1-t", "public/creatives/reel-startup.mp4", "Startup Development (Center)"),
    ("DetNy3ySZTq", "public/creatives/reel-app.mp4", "Application Development (Left)"),
    ("DerNn3vS9Ez", "public/creatives/reel-software.mp4", "Software Development (Right)")
]

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": "https://www.instagram.com/",
    "Origin": "https://www.instagram.com"
}

opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor())
opener.addheaders = list(headers.items())

for reel_id, output_path, label in reels:
    print(f"\n--- Processing {label} ({reel_id}) ---")
    embed_url = f"https://www.instagram.com/reel/{reel_id}/embed/"
    try:
        req = urllib.request.Request(embed_url, headers=headers)
        with opener.open(req) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
        
        # Search for video_url in the embed JS
        matches = re.findall(r'video_url\\":\\"([^"\\]*(?:\\.[^"\\]*)*)\\"', html)
        if not matches:
            # Try alternate pattern
            matches = re.findall(r'"video_url":"([^"]+)"', html)
        
        if matches:
            raw_url = matches[0]
            # Replace escaped characters
            video_url = json.loads(f'"{raw_url}"')
            print(f"Extracted Video URL: {video_url[:90]}...")
            
            # Download video
            v_req = urllib.request.Request(video_url, headers=headers)
            with opener.open(v_req) as v_resp:
                data = v_resp.read()
                with open(output_path, "wb") as f:
                    f.write(data)
            print(f"SUCCESS! Saved {output_path} ({len(data)} bytes)")
        else:
            print(f"FAILED to find video_url for {reel_id}")
    except Exception as e:
        print(f"ERROR downloading {reel_id}: {e}")
