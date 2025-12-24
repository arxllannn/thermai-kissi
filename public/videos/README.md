# Video Assets

## Hero Background Video

Place your banya ambiance video in this directory with the following naming:

- **banya-ambiance.mp4** - Main video file (MP4 format for broad compatibility)
- **banya-ambiance.webm** - WebM format (optional, for better compression)

### Video Specifications

**Recommended Settings:**
- Resolution: 1920x1080 (Full HD) or 1280x720 (HD)
- Format: MP4 (H.264 codec)
- Duration: 10-30 seconds (will loop seamlessly)
- File size: Keep under 5MB for optimal performance
- Frame rate: 24-30 fps
- Aspect ratio: 16:9

### Tips for Best Results

1. **Compression**: Use tools like HandBrake or FFmpeg to compress the video
2. **Loop-friendly**: Ensure the video loops smoothly (end frame similar to start frame)
3. **Content**: Focus on atmospheric shots - steam, water, ambiance
4. **Lighting**: Warmer tones work best with the site's color scheme
5. **Motion**: Subtle, slow motion works better than fast-paced footage

### Fallback

If no video is provided, the site will display the gradient background as a fallback, ensuring the site still looks professional.

### Example FFmpeg Compression Command

```bash
ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -preset slow -vf scale=1920:1080 banya-ambiance.mp4
```

This command will compress your video while maintaining good quality.
