# External API Integration Guide

**Varuna Marine Services B.V. - Smart Sustainable Shipping**

Version 2.0.0 | December 4, 2025

## Overview
This project is ready to integrate real-time data from Varuna Marine (varunamarine.eu) or any external API.

**Real Contact Data Already Integrated**: Contact information has been fetched from varunamarine.eu and integrated into:
- ContactPage.tsx (full company details with map)
- Footer.tsx (social links and newsletter)
- Navbar.tsx (company branding)
- LandingPage.tsx (contact section)

## Setup Instructions

### Step 1: Get API Credentials
1. Contact Varuna Marine for API access
2. Obtain your API key and endpoint URLs
3. Review their API documentation

### Step 2: Configure Environment Variables
Update `.env.local` file:
```env
VITE_EXTERNAL_API_URL=https://api.varunamarine.eu
VITE_EXTERNAL_API_KEY=your-actual-api-key
```

### Step 3: Enable External API
In `src/adapters/infrastructure/externalApiConfig.ts`:
```typescript
enabled: true, // Change from false to true
```

### Step 4: Update API Methods
In `src/adapters/infrastructure/apiClient.ts`, replace the placeholder methods:

```typescript
async getProjects(): Promise<Project[]> {
  const { data } = await axios.get(
    `${EXTERNAL_API_CONFIG.baseURL}${EXTERNAL_API_CONFIG.endpoints.projects}`,
    {
      headers: {
        'Authorization': `Bearer ${EXTERNAL_API_CONFIG.apiKey}`,
        'Content-Type': 'application/json'
      }
    }
  );
  return data;
}
```

### Step 5: Create Pages
Once API is configured, uncomment the routes in `App.tsx`:
```typescript
<Route path="/projects" element={<ProjectsPage />} />
<Route path="/services" element={<ServicesPage />} />
<Route path="/innovations" element={<InnovationsPage />} />
```

## API Endpoints Ready

The following API integration points are prepared:

### Projects
- **Method**: `apiService.getProjects()`
- **Returns**: `Project[]`
- **Fields**: id, title, description, category, imageUrl, status, year, technologies

### Services
- **Method**: `apiService.getServices()`
- **Returns**: `Service[]`
- **Fields**: id, title, description, icon, features, category

### Innovations
- **Method**: `apiService.getInnovations()`
- **Returns**: `Innovation[]`
- **Fields**: id, title, description, impact, imageUrl, technologies

### Testimonials
- **Method**: `apiService.getTestimonials()`
- **Returns**: `Testimonial[]`
- **Fields**: id, name, company, role, content, rating, imageUrl

### Contact Info
- **Method**: `apiService.getContactInfo()`
- **Returns**: `ContactInfo`
- **Fields**: email, phone, address, socialMedia

## Example Usage

```typescript
import { useEffect, useState } from 'react';
import apiService from '../../infrastructure/apiClient';
import { Project } from '../../../core/domain/entities';

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await apiService.getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div>
      {loading ? 'Loading...' : projects.map(project => (
        <div key={project.id}>{project.title}</div>
      ))}
    </div>
  );
};
```

## Authentication Options

### Bearer Token
```typescript
headers: {
  'Authorization': `Bearer ${apiKey}`
}
```

### API Key Header
```typescript
headers: {
  'X-API-Key': apiKey
}
```

### Basic Auth
```typescript
headers: {
  'Authorization': `Basic ${btoa(`${username}:${password}`)}`
}
```

## CORS Configuration

If you encounter CORS issues:

1. **Backend Proxy** (Recommended)
   - Add proxy endpoint in your backend
   - Forward requests to external API
   - Handle authentication server-side

2. **CORS Proxy Service**
   - Use cors-anywhere or similar
   - Only for development

3. **Ask API Provider**
   - Request CORS to be enabled for your domain

## Testing Without Real API

Mock data is provided in placeholder methods. You can:
1. Return sample data for testing
2. Use JSON files in `/public/data/`
3. Create a mock API server

## Next Steps

1. **Get API Access**: Contact Varuna Marine
2. **Test Endpoints**: Use Postman/Thunder Client
3. **Update Config**: Add credentials to `.env.local`
4. **Build Pages**: Create UI components for each data type
5. **Deploy**: Ensure env variables are set in production

## Support

For API integration issues:
- Check browser console for errors
- Verify API key is valid
- Check network tab for failed requests
- Review API documentation
- Test endpoints with curl/Postman first

---

## Contact Varuna Marine Services B.V.

**Visiting Address**:  
H.J.E. Wenckebachweg 58  
1114 AD Amsterdam-Duivendrecht  
Netherlands

**Registered Address**:  
Kraaipanstraat 46  
1091 PM Amsterdam  
Netherlands

**Contact**:  
📞 Phone: +31 107 640 935  
📧 Email: info@varunamarine.eu  
🌐 Website: https://varunamarine.eu

**Business Details**:  
KvK: 77988728  
VAT: NL861224139B01

**Certification**:  
DNV ISO 9001:2015 Certified

**Support**: 24/7 Support Available

**Social Media**:  
🔗 LinkedIn: linkedin.com/company/varuna-marine-services  
🐦 Twitter: @Varunamarine
