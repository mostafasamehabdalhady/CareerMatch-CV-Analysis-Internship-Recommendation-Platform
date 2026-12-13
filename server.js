require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const sequelize = require('./config/database');
const User = require('./models/User');
const Student = require('./models/Student');
const CV = require('./models/CV');
const CVSection = require('./models/CVSection');
const Skill = require('./models/Skill');
const CVSkill = require('./models/CVSkill');
const Internship = require('./models/Internship');
const InternshipSkill = require('./models/InternshipSkill');
const MatchResult = require('./models/MatchResult');
const MatchMatchedSkill = require('./models/MatchMatchedSkill');
const MatchMissingSkill = require('./models/MatchMissingSkill');
const Application = require('./models/Application');
const ApplicationHistory = require('./models/ApplicationHistory');

User.hasOne(Student, { foreignKey: 'student_id', as: 'student', onDelete: 'CASCADE' });
Student.belongsTo(User, { foreignKey: 'student_id', as: 'user' });
CV.hasMany(CVSection, { foreignKey: 'cv_id', as: 'sections', onDelete: 'CASCADE' });
CVSection.belongsTo(CV, { foreignKey: 'cv_id', as: 'cv' });
CV.belongsToMany(Skill, { through: CVSkill, foreignKey: 'cv_id', otherKey: 'skill_id', as: 'skills' });
Skill.belongsToMany(CV, { through: CVSkill, foreignKey: 'skill_id', otherKey: 'cv_id', as: 'cvs' });
Internship.belongsToMany(Skill, { through: InternshipSkill, foreignKey: 'internship_id', otherKey: 'skill_id', as: 'requiredSkills' });
Skill.belongsToMany(Internship, { through: InternshipSkill, foreignKey: 'skill_id', otherKey: 'internship_id', as: 'internships' });
MatchResult.hasMany(MatchMatchedSkill, { foreignKey: 'match_id', as: 'matchedSkills', onDelete: 'CASCADE' });
MatchMatchedSkill.belongsTo(Skill, { foreignKey: 'skill_id', as: 'skill' });
MatchResult.hasMany(MatchMissingSkill, { foreignKey: 'match_id', as: 'missingSkills', onDelete: 'CASCADE' });
MatchMissingSkill.belongsTo(Skill, { foreignKey: 'skill_id', as: 'skill' });
MatchResult.belongsTo(Internship, { foreignKey: 'internship_id', as: 'internship' });
Student.hasMany(Application, { foreignKey: 'student_id', as: 'applications' });
Application.belongsTo(Student, { foreignKey: 'student_id', as: 'student' });
Application.belongsTo(Internship, { foreignKey: 'internship_id', as: 'internship' });
Internship.hasMany(Application, { foreignKey: 'internship_id', as: 'applications' });
Application.hasMany(ApplicationHistory, { foreignKey: 'application_id', as: 'history', onDelete: 'CASCADE' });
ApplicationHistory.belongsTo(Application, { foreignKey: 'application_id', as: 'application' });

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", 'https://cdn.jsdelivr.net'], styleSrc: ["'self'", 'https://cdn.jsdelivr.net', "'unsafe-inline'"], fontSrc: ["'self'", 'https://cdn.jsdelivr.net', 'data:'], imgSrc: ["'self'", 'data:'], connectSrc: ["'self'"] } } }));
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/cv', require('./routes/cvRoutes'));
app.use('/api/matching', require('./routes/matchingRoutes'));
app.use('/api/internships', require('./routes/internshipRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', name: 'CareerMatch API' }));

const PORT = process.env.PORT || 3000;
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('MySQL connected successfully.');
    await sequelize.sync();
    console.log('Database tables synchronized.');
   app.listen(PORT, '0.0.0.0', () =>
  console.log(`CareerMatch running at http://localhost:${PORT}`)
);
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}
startServer();

