# How to Add Images and Videos for Food Details

The application supports both images and videos for food items. Here's how to use them:

## Database Fields

The Food model has the following fields for media:
- **imageUrl**: URL to the food image (required)
- **videoUrl**: URL to a YouTube video (optional)
- **recipe**: Legacy field for video URL (optional)

## Adding Food Items with Images and Videos

### Step 1: Login as Admin
- Go to `/login/admin`
- Email: `admin@example.com`
- Password: `Admin@123`

### Step 2: Go to Admin Panel
- Click on "Admin" in the navbar
- You'll see the "Manage Foods" form

### Step 3: Add Food Details

Fill in the form with:

**Name:** (e.g., "Biryani")
**Country:** (e.g., "India")
**Description:** (e.g., "Fragrant rice dish with spices and meat")

**Image URL:** 
- Provide a direct image URL (must end with .jpg, .png, etc.)
- Examples:
  - `https://example.com/biryani.jpg`
  - `https://images.com/food/biryani.png`
- **Note:** The image preview will display below the input as you type

**Video URL (YouTube):**
- Provide a YouTube link in any of these formats:
  - `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
  - `https://youtu.be/dQw4w9WgXcQ`
  - `https://www.youtube.com/embed/dQw4w9WgXcQ`
- The app automatically extracts the video ID and embeds it
- Leave blank if you don't want a video

**Recipe:** (Legacy field for backwards compatibility)
- Can also be used for video URLs if needed

### Step 4: Submit
- Click "Create" to add the new food item

## Viewing Food Details

When a user clicks on a food item:

1. **Image Display**: The main image is shown at the top
2. **Location List**: Shows available locations where the food can be found
3. **YouTube Video**: Embedded below locations (if videoUrl was provided)

### Supported Video Formats
The app automatically converts YouTube URLs to embedded format:
- `youtube.com/watch?v=...` → Embedded video
- `youtu.be/...` → Embedded video
- `youtube.com/embed/...` → Embedded video

## Important Notes

### Image URLs
- Must be direct links to image files (not redirects)
- Common formats: .jpg, .png, .gif, .webp
- Use CORS-friendly image hosts or ensure CORS is enabled

### Video URLs
- Currently supports YouTube videos
- Extract video ID automatically from any YouTube format
- Video displays in embedded player (full screen compatible)

### Example Food Entry
```json
{
  "name": "Pad Thai",
  "country": "Thailand",
  "description": "Stir-fried noodles with shrimp, tofu, and peanuts",
  "imageUrl": "https://images.example.com/pad-thai.jpg",
  "videoUrl": "https://youtu.be/dQw4w9WgXcQ"
}
```

## Editing Food Items

1. Go to Admin Panel
2. Find the food in "Existing Foods" list
3. Click "Edit"
4. Modify any field including image or video URLs
5. Click "Update" to save changes

## Tips

- **Test image URLs first** by opening them in a new tab to ensure they work
- **YouTube videos** need to be publicly available
- **Image preview** shows real-time as you type the image URL
- **Legacy support** - if you have old entries with recipes containing video URLs, they still work

