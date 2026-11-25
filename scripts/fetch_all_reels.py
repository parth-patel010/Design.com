import subprocess
import json
import os

reels = [
    {
        "id": "DetNy3ySZTq",
        "video": "public/creatives/reel-app.mp4",
        "poster": "public/creatives/poster-app.jpg",
        "name": "Application Development"
    },
    {
        "id": "DetQEWWS1-t",
        "video": "public/creatives/reel-startup.mp4",
        "poster": "public/creatives/poster-startup.jpg",
        "name": "Startup Development"
    },
    {
        "id": "DerNn3vS9Ez",
        "video": "public/creatives/reel-software.mp4",
        "poster": "public/creatives/poster-software.jpg",
        "name": "Software Development"
    }
]

for reel in reels:
    reel_id = reel["id"]
    video_path = reel["video"]
    poster_path = reel["poster"]
    name = reel["name"]
    print(f"\n=== Fetching {name} ({reel_id}) ===")
    
    embed_url = f"https://www.instagram.com/reel/{reel_id}/embed/"
    res = subprocess.run(["curl", "-s", "-L", embed_url], capture_output=True, text=True)
    html = res.stdout
    
    # 1. Video URL
    needle_v = '\\"video_url\\":\\"'
    v_idx = html.find(needle_v)
    if v_idx != -1:
        start = v_idx + len(needle_v)
        end = html.find('\\"', start)
        raw_v = html[start:end]
        video_url = json.loads(f'"{raw_v}"').replace('\\/', '/')
        print(f"Downloading video from: {video_url[:80]}...")
        subprocess.run(["curl", "-s", "-L", "-H", "Referer: https://www.instagram.com/", video_url, "-o", video_path])
        if os.path.exists(video_path):
            print(f"Saved {video_path}: {os.path.getsize(video_path)} bytes")
    else:
        print(f"Could not find video_url for {reel_id}")
        
    # 2. Thumbnail / Poster image URL
    needle_p = '\\"display_url\\":\\"'
    p_idx = html.find(needle_p)
    if p_idx != -1:
        start = p_idx + len(needle_p)
        end = html.find('\\"', start)
        raw_p = html[start:end]
        poster_url = json.loads(f'"{raw_p}"').replace('\\/', '/')
        print(f"Downloading poster from: {poster_url[:80]}...")
        subprocess.run(["curl", "-s", "-L", "-H", "Referer: https://www.instagram.com/", poster_url, "-o", poster_path])
        if os.path.exists(poster_path):
            print(f"Saved {poster_path}: {os.path.getsize(poster_path)} bytes")
    else:
        print(f"Could not find display_url for {reel_id}")
