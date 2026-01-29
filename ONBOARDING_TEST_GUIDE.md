# Complete Dealer Onboarding Testing Guide

This guide walks you through testing the entire dealer onboarding flow from start to finish.

## Prerequisites

- Docker installed (for the mock database)
- Node.js and npm/yarn installed
- Firebase project configured

## Step-by-Step Testing

### 1. Set Up the Mock Database

```bash
# Navigate to the mock database directory
cd car-genie-backend/mock-database

# Start MySQL in Docker
docker-compose up -d

# Wait 30 seconds for initialization, then verify
docker-compose ps

# Test the connection
docker exec -it dealership_db mysql -u carrie_readonly -p'Test123!@#' dealership_inventory -e "SELECT COUNT(*) as vehicle_count FROM vehicles;"
```

You should see: `vehicle_count: 10`

### 2. Install Backend Dependencies

The backend needs `mysql2` for database connection testing:

```bash
cd car-genie-backend

# Install mysql2 if not already installed
npm install mysql2

# Or with yarn
yarn add mysql2
```

### 3. Start the Backend Server

```bash
# From car-genie-backend directory
npm run dev

# You should see:
# 🚀 Server running on port 4000
```

The backend will be available at `http://localhost:4000`

### 4. Start the Marketing Frontend

```bash
# From carrie-marketing directory
cd carrie-marketing
npm run dev

# You should see:
# Local: http://localhost:5174/
```

### 5. Test the Onboarding Flow

#### Navigate to Onboarding
Open your browser to: **http://localhost:5174/onboarding**

#### Phase 1: Introduction
- Read through the partnership details
- Click **"Get Started"**

#### Phase 2: Dealership Information
Fill out the form with test data:

| Field | Example Value |
|-------|---------------|
| Dealership Name | Test Motors LLC |
| Contact Person | John Smith |
| Email Address | john@testmotors.com |
| Phone Number | +1 (555) 123-4567 |
| Locations (optional) | 123 Main St, City, State |
| Staff Capacity (optional) | 10-25 employees |
| Inventory Range (optional) | 50-100 vehicles |

Click **"Next"**

#### Phase 3: Database Connection

**Use these EXACT credentials** for the mock database:

| Field | Value |
|-------|-------|
| Database Host | `localhost` |
| Port | `3306` |
| Database Name | `dealership_inventory` |
| Read-Only User | `carrie_readonly` |
| Password | `Test123!@#` |

**Important Steps:**
1. Fill in all the fields
2. Click **"Test Connection"** button
3. You should see: ✅ "Database connection successful!"
4. Click **"Complete Setup"**

### 6. Verify the Application Was Saved

#### Check Backend Logs
In your backend terminal, you should see:
```
POST /api/dealers/onboard
```

#### Check Firestore
1. Go to Firebase Console: https://console.firebase.google.com
2. Navigate to your project
3. Go to **Firestore Database**
4. Look for the collection: `dealerApplications`
5. You should see a new document with:
   - `dealershipName`: "Test Motors LLC"
   - `email`: "john@testmotors.com"
   - `status`: "pending"
   - `dbConnection`: { host, port, dbName, username, password (encrypted) }

### 7. Test the Admin Endpoints (Optional)

#### Get All Applications
```bash
curl http://localhost:4000/api/dealers/applications
```

#### Approve an Application
```bash
# Replace {applicationId} with the ID from Firestore
curl -X POST http://localhost:4000/api/dealers/applications/{applicationId}/approve
```

#### Reject an Application
```bash
curl -X POST http://localhost:4000/api/dealers/applications/{applicationId}/reject \
  -H "Content-Type: application/json" \
  -d '{"reason": "Test rejection"}'
```

## Troubleshooting

### "Connection refused" Error

**Problem:** Backend can't connect to the database

**Solutions:**
1. Check if MySQL is running: `docker-compose ps`
2. Restart the container: `docker-compose restart`
3. Check port 3306 isn't being used: `netstat -an | findstr 3306` (Windows) or `lsof -i :3306` (Mac/Linux)

### "Database does not exist" Error

**Problem:** Database wasn't created during initialization

**Solution:**
```bash
# Stop and remove containers
docker-compose down -v

# Start fresh
docker-compose up -d

# Wait 30 seconds for initialization
```

### "Test Connection" Button Does Nothing

**Problem:** Backend isn't running or wrong URL

**Solutions:**
1. Make sure backend is running on port 4000
2. Check browser console for errors (F12)
3. Verify `VITE_API_URL` in your `.env` file (carrie-marketing)

### Rate Limit Errors

**Problem:** Too many test submissions

**Solution:**
- Wait 1 hour for onboarding rate limit (or modify in [dealer.routes.ts](c:/Users/A/Desktop/car-genie-backend/src/routes/dealer.routes.ts))
- Wait 1 minute for connection test rate limit

## Using Docker Desktop

If you're using Docker Desktop on Windows:

1. The database host should be: `host.docker.internal` (if the backend is also in Docker)
2. Or use `localhost` if the backend runs directly on Windows

## Environment Variables

### carrie-marketing/.env
```env
VITE_API_URL=http://localhost:4000
```

### car-genie-backend/.env
```env
PORT=4000
DB_ENCRYPTION_KEY=your-32-character-encryption-key-here-abcd1234
FRONTEND_URL=http://localhost:5174
FIREBASE_SERVICE_ACCOUNT={"project_id": "...", ...}
```

## Clean Up

When you're done testing:

```bash
# Stop the database
cd mock-database
docker-compose down

# To also remove all data
docker-compose down -v
```

## Next Steps

After successfully testing:

1. **Deploy the mock database** to a cloud provider (AWS RDS, Azure Database, etc.) for remote testing
2. **Add email notifications** for new applications
3. **Create an admin dashboard** to review and approve applications
4. **Add authentication** to the admin endpoints
5. **Set up SSL/TLS** for production database connections

## Production Considerations

Before going live:

- [ ] Replace mock database with secure credential management (AWS Secrets Manager, Azure Key Vault)
- [ ] Add IP whitelisting documentation
- [ ] Implement proper admin authentication
- [ ] Set up email notifications (SendGrid, AWS SES)
- [ ] Add logging and monitoring
- [ ] Test with actual dealership database schemas
- [ ] Create database migration scripts for different DMS (Dealer Management Systems)
