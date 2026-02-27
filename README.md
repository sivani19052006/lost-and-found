# Lost & Found - Interactive Web Application

A modern, interactive React-based web application to help people find lost items and return found ones to their owners.

## Features

✨ **Core Features:**
- **Lost Items Management**: Report and browse lost items from your community
- **Found Items Management**: Report and browse items that have been found
- **Advanced Filtering**: Filter by status, category, and search by keyword
- **Item Details**: View detailed information about each item with contact details
- **Contact Integration**: Direct email and phone contact links for item owners/finders
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive UI**: Smooth animations and transitions for great user experience

## Tech Stack

- **Frontend Framework**: React 18.2.0 with TypeScript
- **Build Tool**: Vite 4.3.0
- **Styling**: CSS3 with custom properties (CSS Variables)
- **JavaScript Runtime**: Node.js with ES modules

## Project Structure

```
lost-and-found/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx          # Navigation bar component
│   │   ├── Navigation.css
│   │   ├── LostItemsList.tsx       # Lost items list display
│   │   ├── FoundItemsList.tsx      # Found items list display
│   │   ├── ItemsList.css           # Shared styles for lists
│   │   ├── PostLostItem.tsx        # Form to post lost items
│   │   ├── PostFoundItem.tsx       # Form to post found items
│   │   ├── PostItem.css            # Shared styles for forms
│   │   ├── ItemDetail.tsx          # Detailed item view with contact info
│   │   └── ItemDetail.css
│   ├── App.tsx                     # Main application component
│   ├── App.css                     # Main app styles
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html                      # HTML template
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Project dependencies
└── .gitignore                      # Git ignore rules
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Setup

1. **Clone or download the project**
   ```bash
   cd lost-and-found
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Available Scripts

- `npm run dev` - Start development server on http://localhost:5173
- `npm run build` - Create optimized production build
- `npm run preview` - Preview the production build locally

## How to Use

### Home Page
- View statistics about lost and found items
- Learn about the platform
- Quick access to browse lost or found items

### Browse Lost Items
1. Click "Lost Items" or "View Lost Items" button
2. Use filters to narrow results:
   - Status (All, Active, Resolved)
   - Category (Personal Items, Bags, Keys, Electronics, Jewelry, Other)
   - Search by keyword
3. Click "View Details & Contact" to see full information and contact the person

### Report a Lost Item
1. Click "Report Lost Item" button
2. Fill in the form with:
   - Item title and description
   - Category and date lost
   - Last known location
   - Your contact information
3. Click "Post Lost Item" to submit

### Report a Found Item
1. Click "Report Found Item" button
2. Fill in the form with:
   - Item description
   - Category and date found
   - Where you found it
   - Your contact information
3. Click "Post Found Item" to submit

### View Item Details
1. Click on any item card's "View Details" button
2. See:
   - Full item description
   - Location and date information
   - Direct email and phone links
   - Safety tips for meeting
3. Contact the person via email or phone
4. Mark as resolved or delete the item

## Component Overview

### Navigation
- Sticky navigation bar with brand and menu
- Responsive mobile menu
- Quick navigation to all main sections

### Item Lists
- Grid layout with filtering capabilities
- Real-time search functionality
- Category and status filtering
- Item cards with key information

### Post Forms
- Comprehensive forms for reporting items
- Required field validation
- Helpful tips sidebar
- Image upload ready (can be extended)

### Item Detail View
- Complete item information
- Contact information with clickable links
- Management options (mark resolved, delete)
- Safety tips for users

## Styling

The application uses:
- **CSS Variables** for consistent theming
- **CSS Grid** for responsive layouts
- **Flexbox** for component layouts
- **Transitions** for smooth interactions
- **Media Queries** for mobile responsiveness

### Color Scheme
- Primary: #3498db (Blue)
- Secondary: #2ecc71 (Green)
- Danger: #e74c3c (Red)
- Dark: #2c3e50 (Dark slate)
- Light: #ecf0f1 (Light gray)

## Future Enhancements

Potential features to add:
- [ ] Image upload and display
- [ ] User authentication system
- [ ] User profiles and history
- [ ] Email notifications
- [ ] Map integration for location display
- [ ] Real-time updates with WebSockets
- [ ] Backend API integration
- [ ] Database storage
- [ ] Advanced search with filters
- [ ] User reviews/ratings
- [ ] Social sharing features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Vite provides fast development and builds
- React lazy loading ready
- CSS optimizations for faster loading
- Responsive images ready

## Accessibility

- Semantic HTML structure
- ARIA labels (ready)
- Keyboard navigation
- Color contrast compliance
- Touch-friendly buttons and inputs

## License

This project is open source and available for educational and personal use.

## Contributing

Feel free to fork this project and submit pull requests for improvements.

## Support

For questions or issues, please create an issue in the project repository.

---

**Built with ❤️ to help reunite people with their lost items**
