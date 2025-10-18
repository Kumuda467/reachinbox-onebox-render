# ReachInbox-Onebox 🚀

Backend assignment for ReachInbox — ready for deployment on Render.

## 🌐 Live API
Example: https://reachinbox-onebox.onrender.com/api/emails/search?q=test

## ⚙️ Setup (Local)
```bash
npm install
npm run build
npm start
```
or
```bash
docker-compose up --build
```

## 🌍 Deploy on Render
1. Push to GitHub
2. Create Web Service in Render
3. Add environment variables:
   - PORT=8080
   - MONGO_URI=<your MongoDB URL>
   - ELASTIC_URL=<your Elastic Cloud URL>
   - ELASTIC_USERNAME=elastic
   - ELASTIC_PASSWORD=<your password>
   - JWT_SECRET=mysecretkey
4. Deploy 🚀

