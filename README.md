# CareerMatch Web Project

Responsive student and administrator web app for CV analysis, internship matching, application tracking, and internship management.

## Main files

- server.js
- config/database.js
- config/secrets.js
- controllers/analysisController.js
- controllers/applicationController.js
- controllers/authController.js
- controllers/cvController.js
- controllers/dashboardController.js
- controllers/internshipController.js
- controllers/matchingController.js
- controllers/profileController.js
- middleware/authMiddleware.js
- middleware/uploadMiddleware.js
- models/Application.js and models/ApplicationHistory.js
- public/index.html
- public/css/styles.css
- public/js/app.js
- routes/applicationRoutes.js
- routes/authRoutes.js
- routes/cvRoutes.js
- routes/dashboardRoutes.js
- routes/internshipRoutes.js
- routes/matchingRoutes.js
- routes/profileRoutes.js
- scripts/seedData.js
- package.json

## Run locally

1. Install Node.js.
2. In this folder, run npm install.
3. Run npm run seed to add the demo administrator and sample internship opportunities.
4. Run npm start and open http://localhost:3000.

The app creates and uses careermatch.sqlite in this folder automatically. No MySQL installation, database service, manual database creation, or database credentials are needed. To change the JWT signing key for deployment, set JWT_SECRET in an optional .env file.

Demo administrator:
- Email: admin@careermatch.local
- Password: AdminDemo123!

Change or remove demo credentials before using real data. Bootstrap 5 is loaded from jsDelivr, so an internet connection is needed for Bootstrap styling.

Password reset by email is not configured because the project has no email service credentials.
