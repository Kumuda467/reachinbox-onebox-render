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
   - MONGO_URI=mongodb+srv://kumudab03_db_user:TgtBt1cVMwSW7A7I@cluster0.nuqr3lw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   - ELASTIC_URL=https://reachinbox-onebox-3ed774.es.us-east-2.aws.elastic-cloud.com
   - ELASTIC_USERNAME=elastic
   - ELASTIC_PASSWORD=R38ERAedE76pB8XNIKwIYO9b
   - JWT_SECRET=mysecretkey
4. Deploy 🚀

