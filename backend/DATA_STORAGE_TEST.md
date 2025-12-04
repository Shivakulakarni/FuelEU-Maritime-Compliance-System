# Data Storage Verification

## Backend API Endpoints for User Data Storage

The backend has been updated with POST endpoints that allow users to enter and store data in the PostgreSQL database.

### ✅ Available POST Endpoints

#### 1. **POST /routes** - Create New Route
Stores route data entered by users.

**Request Body:**
```json
{
  "routeId": "USER_ROUTE_001",
  "vesselType": "Container",
  "fuelType": "LNG",
  "year": 2028,
  "ghgIntensity": 75.5,
  "fuelConsumption": 3800,
  "distance": 15000,
  "totalEmissions": 2860,
  "isBaseline": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Route created successfully",
    "route": {
      "id": "clx...",
      "routeId": "USER_ROUTE_001",
      "vesselType": "Container",
      "fuelType": "LNG",
      "year": 2028,
      "ghgIntensity": 75.5,
      "fuelConsumption": 3800,
      "distance": 15000,
      "totalEmissions": 2860,
      "isBaseline": false,
      "createdAt": "2025-12-04T...",
      "updatedAt": "2025-12-04T..."
    }
  }
}
```

#### 2. **POST /compliance/cb** - Create Ship Compliance Record
Stores ship compliance balance data entered by users.

**Request Body:**
```json
{
  "shipId": "SHIP_USER_001",
  "year": 2025,
  "baselineIntensity": 91.0,
  "actualIntensity": 85.5,
  "fuelConsumption": 4500
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Compliance record created successfully",
    "compliance": {
      "id": "clx...",
      "shipId": "SHIP_USER_001",
      "year": 2025,
      "cbGco2eq": 10125000,
      "baselineIntensity": 91.0,
      "actualIntensity": 85.5,
      "cb": 10125000.00,
      "status": "SURPLUS",
      "createdAt": "2025-12-04T...",
      "updatedAt": "2025-12-04T..."
    }
  }
}
```

#### 3. **POST /banking/bank** - Bank Surplus Credits
Already implemented - stores banked credits.

**Request Body:**
```json
{
  "shipId": "SHIP001",
  "year": 2025,
  "amount": 5000000
}
```

#### 4. **POST /banking/apply** - Apply Banked Credits
Already implemented - applies banked credits to deficits.

**Request Body:**
```json
{
  "shipId": "SHIP001",
  "year": 2025,
  "amount": 3000000
}
```

#### 5. **POST /pools** - Create Compliance Pool
Already implemented - creates pooling arrangements.

**Request Body:**
```json
{
  "year": 2025,
  "shipIds": ["SHIP001", "SHIP002", "SHIP003"]
}
```

### Data Flow

```
User Form Input → Frontend → POST Request → Backend API → Validation → Prisma ORM → PostgreSQL Database
```

### Database Constraints

1. **Routes**: Unique constraint on `(year, vesselType, fuelType)`
   - Only one route per combination
   - Prevents duplicate entries

2. **Ship Compliance**: Unique constraint on `(shipId, year)`
   - One compliance record per ship per year
   - Ensures data integrity

3. **Bank Entries**: Unique constraint on `(shipId, year, bankedYear)`
   - Prevents duplicate banking records

4. **Pools**: Unique constraint on `year`
   - One pool per year (members are tracked separately)

### Error Handling

All endpoints include validation and return appropriate errors:

- **400 Bad Request**: Missing fields, invalid data, duplicates
- **404 Not Found**: Referenced records don't exist
- **500 Internal Server Error**: Database or server errors

### Testing the Endpoints

**Using curl:**
```bash
# Create a new route
curl -X POST http://localhost:3000/routes \
  -H "Content-Type: application/json" \
  -d '{"routeId":"TEST001","vesselType":"Container","fuelType":"LNG","year":2028,"ghgIntensity":75.5,"fuelConsumption":3800,"distance":15000,"totalEmissions":2860,"isBaseline":false}'

# Create ship compliance
curl -X POST http://localhost:3000/compliance/cb \
  -H "Content-Type: application/json" \
  -d '{"shipId":"SHIP_NEW_001","year":2025,"baselineIntensity":91.0,"actualIntensity":85.5,"fuelConsumption":4500}'
```

**Using PowerShell:**
```powershell
# Create a new route
$body = @{
    routeId = "TEST001"
    vesselType = "Container"
    fuelType = "LNG"
    year = 2028
    ghgIntensity = 75.5
    fuelConsumption = 3800
    distance = 15000
    totalEmissions = 2860
    isBaseline = $false
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/routes" -Method POST -Body $body -ContentType "application/json"
```

**Using JavaScript (Frontend):**
```javascript
// Create a new route
const response = await fetch('http://localhost:3000/routes', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    routeId: 'USER_ROUTE_001',
    vesselType: 'Container',
    fuelType: 'LNG',
    year: 2028,
    ghgIntensity: 75.5,
    fuelConsumption: 3800,
    distance: 15000,
    totalEmissions: 2860,
    isBaseline: false
  })
});

const data = await response.json();
console.log(data);
```

### Verification in Prisma Studio

After creating data, you can verify it's stored by:

1. Open Prisma Studio: `npx prisma studio`
2. Navigate to the respective table (Route, ShipCompliance, BankEntry, Pool)
3. Look for your newly created records
4. You can filter, search, and edit records

### Current Status

✅ **Backend Endpoints**: Ready and implemented  
✅ **Database Schema**: Configured with proper constraints  
✅ **Data Validation**: Input validation implemented  
✅ **Error Handling**: Comprehensive error responses  
⏳ **Frontend Forms**: Can be connected to these endpoints  

### Next Steps to Test

1. Start the backend server: `npm run dev` (from backend folder)
2. Use any of the testing methods above
3. Check Prisma Studio to see stored data
4. Verify the data persists across server restarts

### Summary

**YES, user-entered data WILL BE STORED in the backend database** when using these endpoints. The implementation includes:

- Proper validation
- Duplicate prevention
- Database persistence via Prisma ORM
- Error handling
- Success/failure responses
- Automatic timestamp tracking (createdAt, updatedAt)

All data is permanently stored in PostgreSQL and can be retrieved, updated, or deleted through the API.
