// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import createMemoryStore from "memorystore";
import session from "express-session";
var MemStorage = class {
  users;
  learningStyles;
  courses;
  modules;
  quizzes;
  userProgress;
  // key = userId_courseId
  forumDiscussions;
  forumReplies;
  userAchievements;
  aiTutorMessages;
  sessionStore;
  currentId;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.learningStyles = /* @__PURE__ */ new Map();
    this.courses = /* @__PURE__ */ new Map();
    this.modules = /* @__PURE__ */ new Map();
    this.quizzes = /* @__PURE__ */ new Map();
    this.userProgress = /* @__PURE__ */ new Map();
    this.forumDiscussions = /* @__PURE__ */ new Map();
    this.forumReplies = /* @__PURE__ */ new Map();
    this.userAchievements = /* @__PURE__ */ new Map();
    this.aiTutorMessages = /* @__PURE__ */ new Map();
    this.currentId = {
      users: 1,
      learningStyles: 1,
      courses: 1,
      modules: 1,
      quizzes: 1,
      userProgress: 1,
      forumDiscussions: 1,
      forumReplies: 1,
      userAchievements: 1,
      aiTutorMessages: 1
    };
    const MemoryStore = createMemoryStore(session);
    this.sessionStore = new MemoryStore({
      checkPeriod: 864e5
      // prune expired entries every 24h
    });
    this.initializeSampleData();
  }
  // Private method to initialize sample courses data
  async initializeSampleData() {
    const webDevCourse = {
      title: "Web Development Fundamentals",
      description: "Learn the basics of web development including HTML, CSS, and JavaScript.",
      domain: "Web Development",
      difficulty: "beginner",
      estimatedDuration: "4 weeks",
      thumbnail: "https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg"
    };
    const webDev = await this.createCourse(webDevCourse);
    const aiCourse = {
      title: "Introduction to Artificial Intelligence",
      description: "Learn the fundamentals of AI, machine learning, and neural networks.",
      domain: "Artificial Intelligence",
      difficulty: "intermediate",
      estimatedDuration: "6 weeks",
      thumbnail: "https://cdn.pixabay.com/photo/2019/04/15/11/47/artificial-intelligence-4129650_1280.jpg"
    };
    const ai = await this.createCourse(aiCourse);
    const cyberCourse = {
      title: "Cybersecurity Essentials",
      description: "Learn the basics of cybersecurity, network security, and ethical hacking.",
      domain: "Cybersecurity",
      difficulty: "intermediate",
      estimatedDuration: "8 weeks",
      thumbnail: "https://cdn.pixabay.com/photo/2017/01/19/07/55/cyber-security-1991324_1280.jpg"
    };
    await this.createCourse(cyberCourse);
    const htmlModule = {
      courseId: webDev.id,
      title: "HTML Fundamentals",
      description: "Learn the basics of HTML and how to structure web pages.",
      content: "<h1>Introduction to HTML</h1><p>HTML is the standard markup language for Web pages...</p>",
      videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE",
      order: 1
    };
    await this.createModule(htmlModule);
    const cssModule = {
      courseId: webDev.id,
      title: "CSS Styling",
      description: "Learn how to style web pages using CSS.",
      content: "<h1>Introduction to CSS</h1><p>CSS is the language we use to style HTML documents...</p>",
      videoUrl: "https://www.youtube.com/embed/1PnVor36_40",
      order: 2
    };
    await this.createModule(cssModule);
    const jsModule = {
      courseId: webDev.id,
      title: "JavaScript Functions",
      description: "Learn how to create and use functions to organize your code.",
      content: "<h1>JavaScript Functions</h1><p>Functions are one of the fundamental building blocks in JavaScript...</p>",
      videoUrl: "https://www.youtube.com/embed/N8ap4k_1QEQ",
      order: 3
    };
    const jsModuleCreated = await this.createModule(jsModule);
    const jsQuiz = {
      moduleId: jsModuleCreated.id,
      title: "JavaScript Functions Quiz",
      description: "Test your knowledge of JavaScript functions",
      questions: [
        {
          id: 1,
          question: "Which of the following correctly defines a JavaScript function?",
          options: [
            { id: "a", text: "function myFunction() {}", correct: true },
            { id: "b", text: "function:myFunction() {}", correct: false },
            { id: "c", text: "myFunction => function() {}", correct: false }
          ]
        },
        {
          id: 2,
          question: "What does the 'return' keyword do in a function?",
          options: [
            { id: "a", text: "Stops the function execution and returns a value", correct: true },
            { id: "b", text: "Prints a value to the console", correct: false },
            { id: "c", text: "Creates a loop inside the function", correct: false }
          ]
        }
      ]
    };
    await this.createQuiz(jsQuiz);
    const introAIModule = {
      courseId: ai.id,
      title: "Introduction to AI",
      description: "Learn the basics of artificial intelligence and its applications.",
      content: "<h1>What is Artificial Intelligence?</h1><p>Artificial Intelligence (AI) refers to the simulation of human intelligence in machines...</p>",
      videoUrl: "https://www.youtube.com/embed/mJeNghZXtMo",
      order: 1
    };
    await this.createModule(introAIModule);
  }
  // User methods
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async getUserByEmail(email) {
    return Array.from(this.users.values()).find(
      (user) => user.email === email
    );
  }
  async createUser(insertUser) {
    const id = this.currentId.users++;
    const createdAt = /* @__PURE__ */ new Date();
    const user = { ...insertUser, id, createdAt };
    this.users.set(id, user);
    return user;
  }
  async getAllUsers() {
    return Array.from(this.users.values());
  }
  // Learning Styles methods
  async getLearningStyle(userId) {
    return Array.from(this.learningStyles.values()).find(
      (style) => style.userId === userId
    );
  }
  async createLearningStyle(learningStyle) {
    const id = this.currentId.learningStyles++;
    const createdAt = /* @__PURE__ */ new Date();
    const style = { ...learningStyle, id, createdAt };
    this.learningStyles.set(id, style);
    return style;
  }
  async updateLearningStyle(userId, learningStyle) {
    const style = await this.getLearningStyle(userId);
    if (!style) return void 0;
    const updatedStyle = { ...style, ...learningStyle };
    this.learningStyles.set(style.id, updatedStyle);
    return updatedStyle;
  }
  // Courses methods
  async getCourse(id) {
    return this.courses.get(id);
  }
  async getAllCourses() {
    return Array.from(this.courses.values());
  }
  async getCoursesByDomain(domain) {
    return Array.from(this.courses.values()).filter(
      (course) => course.domain === domain
    );
  }
  async createCourse(course) {
    const id = this.currentId.courses++;
    const newCourse = { ...course, id };
    this.courses.set(id, newCourse);
    return newCourse;
  }
  // Modules methods
  async getModule(id) {
    return this.modules.get(id);
  }
  async getModulesByCourse(courseId) {
    return Array.from(this.modules.values()).filter((module) => module.courseId === courseId).sort((a, b) => a.order - b.order);
  }
  async createModule(module) {
    const id = this.currentId.modules++;
    const newModule = { ...module, id };
    this.modules.set(id, newModule);
    return newModule;
  }
  // Quizzes methods
  async getQuiz(id) {
    return this.quizzes.get(id);
  }
  async getQuizByModule(moduleId) {
    return Array.from(this.quizzes.values()).find(
      (quiz) => quiz.moduleId === moduleId
    );
  }
  async createQuiz(quiz) {
    const id = this.currentId.quizzes++;
    const newQuiz = { ...quiz, id };
    this.quizzes.set(id, newQuiz);
    return newQuiz;
  }
  // User Progress methods
  async getUserProgressByCourse(userId, courseId) {
    const key = `${userId}_${courseId}`;
    return this.userProgress.get(key);
  }
  async getUserAllProgress(userId) {
    return Array.from(this.userProgress.values()).filter(
      (progress) => progress.userId === userId
    );
  }
  async createUserProgress(progress) {
    const id = this.currentId.userProgress++;
    const lastAccessed = /* @__PURE__ */ new Date();
    const newProgress = { ...progress, id, lastAccessed };
    const key = `${progress.userId}_${progress.courseId}`;
    this.userProgress.set(key, newProgress);
    return newProgress;
  }
  async updateUserProgress(userId, courseId, progress) {
    const key = `${userId}_${courseId}`;
    const existingProgress = this.userProgress.get(key);
    if (!existingProgress) return void 0;
    const lastAccessed = /* @__PURE__ */ new Date();
    const updatedProgress = { ...existingProgress, ...progress, lastAccessed };
    this.userProgress.set(key, updatedProgress);
    return updatedProgress;
  }
  // Forum methods
  async getForumDiscussion(id) {
    return this.forumDiscussions.get(id);
  }
  async getAllForumDiscussions() {
    return Array.from(this.forumDiscussions.values());
  }
  async getForumDiscussionsByDomain(domain) {
    return Array.from(this.forumDiscussions.values()).filter(
      (discussion) => discussion.domain === domain
    );
  }
  async createForumDiscussion(discussion) {
    const id = this.currentId.forumDiscussions++;
    const createdAt = /* @__PURE__ */ new Date();
    const newDiscussion = { ...discussion, id, createdAt };
    this.forumDiscussions.set(id, newDiscussion);
    return newDiscussion;
  }
  async getForumReplies(discussionId) {
    return Array.from(this.forumReplies.values()).filter(
      (reply) => reply.discussionId === discussionId
    );
  }
  async createForumReply(reply) {
    const id = this.currentId.forumReplies++;
    const createdAt = /* @__PURE__ */ new Date();
    const newReply = { ...reply, id, createdAt };
    this.forumReplies.set(id, newReply);
    return newReply;
  }
  // User Achievements methods
  async getUserAchievements(userId) {
    return Array.from(this.userAchievements.values()).filter(
      (achievement) => achievement.userId === userId
    );
  }
  async createUserAchievement(achievement) {
    const id = this.currentId.userAchievements++;
    const earnedAt = /* @__PURE__ */ new Date();
    const newAchievement = { ...achievement, id, earnedAt };
    this.userAchievements.set(id, newAchievement);
    return newAchievement;
  }
  // AI Tutor methods
  async getAiTutorMessages(userId) {
    return Array.from(this.aiTutorMessages.values()).filter((message) => message.userId === userId).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }
  async createAiTutorMessage(message) {
    const id = this.currentId.aiTutorMessages++;
    const createdAt = /* @__PURE__ */ new Date();
    const newMessage = { ...message, id, createdAt };
    this.aiTutorMessages.set(id, newMessage);
    return newMessage;
  }
};
var storage = new MemStorage();

// server/auth.ts
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session2 from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

// server/user.model.ts
import mongoose from "mongoose";
var userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  progress: { type: Object, default: {} },
  currentCourse: { type: String, default: "" }
});
var User = mongoose.models.User || mongoose.model("User", userSchema);
var user_model_default = User;

// server/auth.ts
var scryptAsync = promisify(scrypt);
async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const buf = await scryptAsync(password, salt, 64);
  return `${buf.toString("hex")}.${salt}`;
}
async function comparePasswords(supplied, stored) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = await scryptAsync(supplied, salt, 64);
  return timingSafeEqual(hashedBuf, suppliedBuf);
}
function setupAuth(app2) {
  const sessionSettings = {
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1e3 * 60 * 60 * 24 * 7,
      // 1 week
      httpOnly: true,
      secure: false,
      // set to true if using HTTPS in production
      sameSite: "lax"
      // or "none" if using HTTPS and cross-site
    }
  };
  app2.set("trust proxy", 1);
  app2.use(session2(sessionSettings));
  app2.use(passport.initialize());
  app2.use(passport.session());
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await user_model_default.findOne({ username });
        if (!user || !await comparePasswords(password, user.password)) {
          return done(null, false);
        } else {
          return done(null, user.toObject());
        }
      } catch (err) {
        return done(err);
      }
    })
  );
  passport.serializeUser((user, done) => done(null, user._id));
  passport.deserializeUser(async (id, done) => {
    try {
      const userDoc = await user_model_default.findById(id).lean();
      if (!userDoc || Array.isArray(userDoc)) return done(null, false);
      const mappedUser = {
        id: 0,
        // dummy value for type compatibility
        _id: userDoc._id,
        // use _id for MongoDB
        username: userDoc.username,
        password: userDoc.password,
        fullName: userDoc.fullName,
        email: userDoc.email,
        createdAt: userDoc.createdAt || null,
        progress: userDoc.progress || {},
        currentCourse: userDoc.currentCourse || "",
        certificates: userDoc.certificates || []
      };
      done(null, mappedUser);
    } catch (err) {
      done(err);
    }
  });
  app2.post("/api/register", async (req, res, next) => {
    try {
      const { username, password, fullName, email } = req.body;
      if (!username || !password || !fullName || !email) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const existingUser = await user_model_default.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      const existingEmail = await user_model_default.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({ message: "Email already exists" });
      }
      const user = await user_model_default.create({
        username,
        password: await hashPassword(password),
        fullName,
        email
      });
      req.login(user.toObject(), (err) => {
        if (err) return next(err);
        const { password: password2, ...userWithoutPassword } = user.toObject();
        res.status(201).json(userWithoutPassword);
      });
    } catch (error) {
      next(error);
    }
  });
  app2.post("/api/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
      if (err) return next(err);
      if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      req.login(user, (err2) => {
        if (err2) return next(err2);
        const { password, ...userWithoutPassword } = user;
        res.status(200).json(userWithoutPassword);
      });
    })(req, res, next);
  });
  app2.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });
  app2.get("/api/user", (req, res) => {
    if (!req.isAuthenticated() || !req.user) return res.sendStatus(401);
    const { password, ...userWithoutPassword } = req.user;
    res.json(userWithoutPassword);
  });
}

// shared/schema.ts
import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  email: true
});
var learningStyles = pgTable("learning_styles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  learningType: text("learning_type").notNull(),
  // story-based, theory-based, practical-based
  domain: text("domain").notNull(),
  // Web Dev, AI, Cybersecurity, etc.
  assessmentResults: json("assessment_results"),
  // JSON results from the assessment
  createdAt: timestamp("created_at").defaultNow()
});
var insertLearningStyleSchema = createInsertSchema(learningStyles).omit({
  id: true,
  createdAt: true
}).partial({
  userId: true,
  assessmentResults: true
});
var courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  domain: text("domain").notNull(),
  difficulty: text("difficulty").notNull(),
  // beginner, intermediate, advanced
  estimatedDuration: text("estimated_duration").notNull(),
  // e.g., "4 weeks"
  thumbnail: text("thumbnail")
});
var insertCourseSchema = createInsertSchema(courses).omit({
  id: true
});
var modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id").notNull().references(() => courses.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(),
  // HTML content or path to content
  videoUrl: text("video_url"),
  order: integer("order").notNull()
});
var insertModuleSchema = createInsertSchema(modules).omit({
  id: true
});
var quizzes = pgTable("quizzes", {
  id: serial("id").primaryKey(),
  moduleId: integer("module_id").notNull().references(() => modules.id),
  title: text("title").notNull(),
  description: text("description"),
  questions: json("questions").notNull()
  // JSON array of quiz questions
});
var insertQuizSchema = createInsertSchema(quizzes).omit({
  id: true
});
var userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  courseId: integer("course_id").notNull().references(() => courses.id),
  progress: integer("progress").notNull().default(0),
  // percentage of course completed
  lastAccessed: timestamp("last_accessed").defaultNow(),
  completed: boolean("completed").default(false),
  currentModuleId: integer("current_module_id").references(() => modules.id)
});
var insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true
});
var forumDiscussions = pgTable("forum_discussions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  domain: text("domain").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertForumDiscussionSchema = createInsertSchema(forumDiscussions).omit({
  id: true
});
var forumReplies = pgTable("forum_replies", {
  id: serial("id").primaryKey(),
  discussionId: integer("discussion_id").notNull().references(() => forumDiscussions.id),
  userId: integer("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertForumReplySchema = createInsertSchema(forumReplies).omit({
  id: true
});
var userAchievements = pgTable("user_achievements", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  type: text("type").notNull(),
  // streak, badge, points, etc.
  value: integer("value").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  earnedAt: timestamp("earned_at").defaultNow()
});
var insertUserAchievementSchema = createInsertSchema(userAchievements).omit({
  id: true
});
var aiTutorMessages = pgTable("ai_tutor_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  message: text("message").notNull(),
  isUserMessage: boolean("is_user_message").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertAiTutorMessageSchema = createInsertSchema(aiTutorMessages).omit({
  id: true
});
var assessmentQuestionSchema = z.object({
  id: z.number(),
  question: z.string(),
  options: z.array(z.object({
    id: z.string(),
    text: z.string(),
    learningTypeIndicator: z.string()
  }))
});
var domainSelectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string().optional()
});
var learningPathSchema = z.object({
  userId: z.number(),
  domain: z.string(),
  learningType: z.string(),
  courses: z.array(z.number())
});

// server/ai-tutor.ts
var domainResponses = {
  "Web Development": [
    "In web development, it's important to understand the separation of concerns between HTML (structure), CSS (presentation), and JavaScript (behavior).",
    "When learning web frameworks like React, start by understanding components and props before diving into state management.",
    "For responsive design, I recommend using a mobile-first approach as it's generally easier to scale up than to scale down.",
    "Modern CSS features like Grid and Flexbox have made complex layouts much easier to implement.",
    "Understanding HTTP and REST principles is essential for effectively working with APIs in web applications.",
    "Web accessibility should be considered from the beginning of development, not as an afterthought.",
    "Version control with Git is a fundamental skill for any web developer working in teams.",
    "When optimizing web performance, focus on reducing bundle size, lazy loading, and efficient DOM operations."
  ],
  "Artificial Intelligence": [
    "Understanding the fundamentals of linear algebra and calculus will help you grasp many AI concepts more easily.",
    "When working with machine learning models, always split your data into training, validation, and test sets.",
    "Data preprocessing is often the most time-consuming but crucial part of any machine learning project.",
    "Start with simpler models before moving to complex ones - often a well-tuned simple model can outperform a poorly configured complex one.",
    "Neural networks are powerful but require significant data and computing resources. Consider if your problem truly needs deep learning.",
    "Understanding bias and variance tradeoff is key to diagnosing performance issues in your models.",
    "Feature engineering can often be more important than the choice of algorithm in many machine learning problems.",
    "Ethics in AI is not just a theoretical concern - it directly impacts how your models perform in real-world applications."
  ],
  "Cybersecurity": [
    "Security is all about layers - never rely on a single protective measure.",
    "Understanding the basics of cryptography is essential for implementing secure communications.",
    "Regular security audits and penetration testing are crucial practices for maintaining system security.",
    "Social engineering remains one of the most effective attack vectors - technical protections must be paired with user education.",
    "Keeping systems and software updated is one of the simplest yet most effective security practices.",
    "When designing secure systems, always follow the principle of least privilege.",
    "Understanding common vulnerabilities like SQL injection, XSS, and CSRF is fundamental for web application security.",
    "Incident response planning is as important as prevention - you need to be prepared for when, not if, a breach occurs."
  ],
  "Data Science": [
    "Data cleaning and preparation typically takes 80% of the time in data science projects, but it's fundamental to success.",
    "Visualization is a powerful tool for understanding data patterns before applying complex algorithms.",
    "Always check your assumptions about the data - distribution, independence, and homogeneity can significantly impact results.",
    "Feature selection and dimensionality reduction are key for building efficient, generalizable models.",
    "Understanding statistical concepts like p-values, confidence intervals, and regression assumptions is essential.",
    "Communication of results to non-technical stakeholders is a crucial skill - focus on insights, not technical details.",
    "Time series data requires specific techniques like seasonality decomposition and stationarity tests.",
    "For big data problems, consider distributed computing frameworks like Spark rather than trying to process everything in memory."
  ],
  "Mobile Development": [
    "When designing mobile apps, consider the constraints of smaller screens and touch interaction from the beginning.",
    "Platform-specific design guidelines (Material Design for Android, Human Interface Guidelines for iOS) are important for user acceptance.",
    "Managing the application lifecycle correctly is crucial for performance and battery optimization.",
    "Testing on actual devices is essential - emulators can't replicate all real-world conditions.",
    "Offline capabilities and synchronization strategies should be considered early in development.",
    "Push notifications require thoughtful implementation to be helpful rather than annoying to users.",
    "Responsive layouts with flexible components are key for supporting different screen sizes and orientations.",
    "For cross-platform development, evaluate tools like React Native or Flutter based on your specific requirements."
  ]
};
var generalResponses = [
  "That's a great question! Let me help you understand this concept more clearly.",
  "I'd recommend breaking this problem down into smaller parts to make it more manageable.",
  "Have you tried applying what you've learned to a small project? It's one of the best ways to solidify your understanding.",
  "Learning this topic takes time, so don't be discouraged if you don't understand everything immediately.",
  "Let's approach this step by step to ensure you have a solid foundation before moving forward.",
  "That's an interesting perspective! Have you considered looking at it from this angle as well?",
  "Based on your learning style, you might find it helpful to visualize this concept with a diagram.",
  "This is a common challenge many students face. Here's how I suggest approaching it...",
  "Great progress! You're asking exactly the right questions at this stage of your learning journey.",
  "Let's connect this new concept with what you already know to help it stick better."
];
var learningStyleResponses = {
  "story-based": [
    "Let me share a real-world example that illustrates this concept...",
    "Think of it like this: imagine you're building a house. This concept would be similar to the foundation...",
    "This reminds me of a case study where a team faced a similar challenge and solved it by...",
    "The history behind this concept is fascinating. It was developed when...",
    "Here's how this applies in a real-world scenario you might encounter..."
  ],
  "theory-based": [
    "Let's examine the underlying principles that make this work...",
    "The theoretical framework for this concept has three main components...",
    "Understanding the mathematical model behind this will help clarify why it works this way...",
    "From a conceptual perspective, we can analyze this as a system with these properties...",
    "Let's break down the logical structure of this concept to understand it thoroughly..."
  ],
  "practical-based": [
    "Let's work through a hands-on example to demonstrate how this works...",
    "Try implementing this small code snippet and see what happens when you modify different parts...",
    "A practical exercise you can try is to...",
    "Here's a step-by-step approach you can follow to implement this concept...",
    "Let's build a minimal working example together to illustrate this principle..."
  ]
};
async function generateAiTutorResponse(userId, userMessage, domain, learningStyle) {
  const lowerCaseMessage = userMessage.toLowerCase();
  let responsePool = [];
  if (domain && domain in domainResponses) {
    responsePool = responsePool.concat(domainResponses[domain]);
  }
  if (learningStyle && learningStyle in learningStyleResponses) {
    responsePool = responsePool.concat(learningStyleResponses[learningStyle]);
  }
  responsePool = responsePool.concat(generalResponses);
  const randomIndex = Math.floor(Math.random() * responsePool.length);
  let response = responsePool[randomIndex];
  if (lowerCaseMessage.includes("help") || lowerCaseMessage.includes("stuck") || lowerCaseMessage.includes("confused")) {
    response = "I understand this can be challenging. " + response;
  } else if (lowerCaseMessage.includes("thank") || lowerCaseMessage.includes("thanks")) {
    response = "You're welcome! I'm glad I could help. " + response;
  } else if (lowerCaseMessage.includes("how") || lowerCaseMessage.includes("what") || lowerCaseMessage.includes("why")) {
    response = "That's an excellent question. " + response;
  }
  const followUps = [
    " Does that help clarify things?",
    " Would you like me to explain this in a different way?",
    " What specific aspect would you like to explore further?",
    " How does this relate to what you're currently working on?",
    " Is there a particular part that you'd like me to elaborate on?"
  ];
  const randomFollowUp = followUps[Math.floor(Math.random() * followUps.length)];
  response += randomFollowUp;
  return response;
}
async function processAiTutorMessage(userId, userMessage, domain, learningStyle) {
  const aiResponse = await generateAiTutorResponse(userId, userMessage, domain, learningStyle);
  const insertUserMessage = {
    userId,
    message: userMessage,
    isUserMessage: true
  };
  const savedUserMessage = await storage.createAiTutorMessage(insertUserMessage);
  const insertAiMessage = {
    userId,
    message: aiResponse,
    isUserMessage: false
  };
  const savedAiMessage = await storage.createAiTutorMessage(insertAiMessage);
  return {
    userMessage: savedUserMessage,
    aiMessage: savedAiMessage
  };
}

// server/routes.ts
async function registerRoutes(app2) {
  setupAuth(app2);
  app2.get("/api/courses", async (req, res) => {
    try {
      const courses2 = await storage.getAllCourses();
      res.json(courses2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch courses" });
    }
  });
  app2.get("/api/courses/domain/:domain", async (req, res) => {
    try {
      const { domain } = req.params;
      const courses2 = await storage.getCoursesByDomain(domain);
      res.json(courses2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch courses by domain" });
    }
  });
  app2.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(parseInt(req.params.id));
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course" });
    }
  });
  app2.get("/api/courses/:id/modules", async (req, res) => {
    try {
      const modules2 = await storage.getModulesByCourse(parseInt(req.params.id));
      res.json(modules2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch modules" });
    }
  });
  app2.get("/api/modules/:id", async (req, res) => {
    try {
      const module = await storage.getModule(parseInt(req.params.id));
      if (!module) {
        return res.status(404).json({ message: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch module" });
    }
  });
  app2.get("/api/modules/:id/quiz", async (req, res) => {
    try {
      const quiz = await storage.getQuizByModule(parseInt(req.params.id));
      if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quiz" });
    }
  });
  app2.post("/api/learning-style", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      console.log("Learning style request body:", req.body);
      const learningStyleData = {
        userId: req.user.id,
        learningType: req.body.learningType,
        domain: req.body.domain,
        assessmentResults: req.body.assessmentResults || {}
      };
      console.log("Processed learning style data:", learningStyleData);
      const existingStyle = await storage.getLearningStyle(req.user.id);
      if (existingStyle) {
        console.log("Updating existing learning style for user:", req.user.id);
        const updatedStyle = await storage.updateLearningStyle(req.user.id, {
          learningType: learningStyleData.learningType,
          domain: learningStyleData.domain,
          assessmentResults: learningStyleData.assessmentResults
        });
        return res.json(updatedStyle);
      }
      console.log("Creating new learning style for user:", req.user.id);
      const learningStyle = await storage.createLearningStyle(learningStyleData);
      console.log("Learning style created successfully:", learningStyle);
      res.status(201).json(learningStyle);
    } catch (error) {
      console.error("Learning style error:", error);
      res.status(500).json({ message: "Failed to save learning style", error: String(error) });
    }
  });
  app2.get("/api/learning-style", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const learningStyle = await storage.getLearningStyle(req.user.id);
      if (!learningStyle) {
        return res.status(404).json({ message: "Learning style not found" });
      }
      res.json(learningStyle);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch learning style" });
    }
  });
  app2.post("/api/progress/:courseId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const courseId = parseInt(req.params.courseId);
      const { progress, currentModuleId, completed } = req.body;
      const course = await storage.getCourse(courseId);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      const existingProgress = await storage.getUserProgressByCourse(req.user.id, courseId);
      if (existingProgress) {
        const updatedProgress = await storage.updateUserProgress(req.user.id, courseId, {
          progress,
          currentModuleId,
          completed
        });
        return res.json(updatedProgress);
      }
      const newProgress = await storage.createUserProgress({
        userId: req.user.id,
        courseId,
        progress: progress || 0,
        currentModuleId,
        completed: completed || false
      });
      res.json(newProgress);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });
  app2.get("/api/progress/:courseId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const courseId = parseInt(req.params.courseId);
      const progress = await storage.getUserProgressByCourse(req.user.id, courseId);
      if (!progress) {
        return res.json({ progress: 0, completed: false });
      }
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });
  app2.get("/api/progress", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const allProgress = await storage.getUserAllProgress(req.user.id);
      res.json(allProgress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch all progress" });
    }
  });
  app2.get("/api/discussions", async (req, res) => {
    try {
      const discussions = await storage.getAllForumDiscussions();
      res.json(discussions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch discussions" });
    }
  });
  app2.get("/api/discussions/domain/:domain", async (req, res) => {
    try {
      const { domain } = req.params;
      const discussions = await storage.getForumDiscussionsByDomain(domain);
      res.json(discussions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch discussions by domain" });
    }
  });
  app2.post("/api/discussions", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const result = insertForumDiscussionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid discussion data" });
      }
      const discussion = await storage.createForumDiscussion({
        ...result.data,
        userId: req.user.id
      });
      res.status(201).json(discussion);
    } catch (error) {
      res.status(500).json({ message: "Failed to create discussion" });
    }
  });
  app2.get("/api/discussions/:id/replies", async (req, res) => {
    try {
      const discussionId = parseInt(req.params.id);
      const replies = await storage.getForumReplies(discussionId);
      res.json(replies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch replies" });
    }
  });
  app2.post("/api/discussions/:id/replies", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const discussionId = parseInt(req.params.id);
      const discussion = await storage.getForumDiscussion(discussionId);
      if (!discussion) {
        return res.status(404).json({ message: "Discussion not found" });
      }
      const result = insertForumReplySchema.safeParse({
        ...req.body,
        discussionId,
        userId: req.user.id
      });
      if (!result.success) {
        return res.status(400).json({ message: "Invalid reply data" });
      }
      const reply = await storage.createForumReply(result.data);
      res.status(201).json(reply);
    } catch (error) {
      res.status(500).json({ message: "Failed to add reply" });
    }
  });
  app2.get("/api/achievements", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const achievements = await storage.getUserAchievements(req.user.id);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });
  app2.get("/api/ai-tutor/messages", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const messages = await storage.getAiTutorMessages(req.user.id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });
  app2.post("/api/ai-tutor/messages", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const result = insertAiTutorMessageSchema.safeParse({
        ...req.body,
        userId: req.user.id
      });
      if (!result.success) {
        return res.status(400).json({ message: "Invalid message data" });
      }
      const learningStyle = await storage.getLearningStyle(req.user.id);
      const response = await processAiTutorMessage(
        req.user.id,
        result.data.message,
        learningStyle?.domain,
        learningStyle?.learningType
      );
      res.status(201).json(response);
    } catch (error) {
      console.error("AI Tutor error:", error);
      res.status(500).json({ message: "Failed to process message" });
    }
  });
  app2.get("/api/assessment-questions", (req, res) => {
    const questions = [
      {
        id: 1,
        question: "When learning something new, I prefer to:",
        options: [
          { id: "a", text: "Read stories or examples about how it's used in real life", learningTypeIndicator: "story-based" },
          { id: "b", text: "Study the underlying principles and theories", learningTypeIndicator: "theory-based" },
          { id: "c", text: "Try it out myself through hands-on activities", learningTypeIndicator: "practical-based" }
        ]
      },
      {
        id: 2,
        question: "I understand concepts best when they are presented as:",
        options: [
          { id: "a", text: "Real-world scenarios or case studies", learningTypeIndicator: "story-based" },
          { id: "b", text: "Detailed explanations with facts and figures", learningTypeIndicator: "theory-based" },
          { id: "c", text: "Interactive exercises or simulations", learningTypeIndicator: "practical-based" }
        ]
      },
      {
        id: 3,
        question: "When faced with a problem, I typically:",
        options: [
          { id: "a", text: "Think about similar situations and how they were resolved", learningTypeIndicator: "story-based" },
          { id: "b", text: "Analyze it logically and break it down into parts", learningTypeIndicator: "theory-based" },
          { id: "c", text: "Try different approaches until I find one that works", learningTypeIndicator: "practical-based" }
        ]
      },
      {
        id: 4,
        question: "I find it easiest to remember information when:",
        options: [
          { id: "a", text: "It's presented in a narrative or storytelling format", learningTypeIndicator: "story-based" },
          { id: "b", text: "It's organized in structured outlines or diagrams", learningTypeIndicator: "theory-based" },
          { id: "c", text: "I've applied it or practiced it myself", learningTypeIndicator: "practical-based" }
        ]
      },
      {
        id: 5,
        question: "When watching educational videos, I prefer ones that:",
        options: [
          { id: "a", text: "Show how the concept affects real people or situations", learningTypeIndicator: "story-based" },
          { id: "b", text: "Provide comprehensive explanations of the subject", learningTypeIndicator: "theory-based" },
          { id: "c", text: "Demonstrate how to do something step by step", learningTypeIndicator: "practical-based" }
        ]
      }
    ];
    res.json(questions);
  });
  app2.get("/api/domains", (req, res) => {
    const domains = [
      {
        id: "web-dev",
        name: "Web Development",
        description: "Learn to build modern websites and web applications",
        image: "https://cdn.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg"
      },
      {
        id: "ai-ml",
        name: "Artificial Intelligence",
        description: "Explore machine learning, neural networks, and AI applications",
        image: "https://cdn.pixabay.com/photo/2018/05/08/08/44/artificial-intelligence-3382507_1280.jpg"
      },
      {
        id: "cybersecurity",
        name: "Cybersecurity",
        description: "Master network security, ethical hacking, and threat prevention",
        image: "https://cdn.pixabay.com/photo/2017/05/10/22/28/cyber-security-2301730_1280.jpg"
      },
      {
        id: "mobile-dev",
        name: "Mobile Development",
        description: "Create apps for iOS and Android platforms",
        image: "https://cdn.pixabay.com/photo/2017/01/04/20/15/mobile-application-1953143_1280.jpg"
      },
      {
        id: "data-science",
        name: "Data Science",
        description: "Analyze data and extract valuable insights using statistical methods",
        image: "https://cdn.pixabay.com/photo/2017/01/17/12/41/analytics-1986901_1280.jpg"
      }
    ];
    res.json(domains);
  });
  app2.get("/api/profile", async (req, res) => {
    if (!req.isAuthenticated() || !req.user) return res.sendStatus(401);
    const user = await user_model_default.findById(req.user._id).lean();
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user && typeof user === "object" && "password" in user) delete user.password;
    res.json(user);
  });
  app2.put("/api/profile", async (req, res) => {
    if (!req.isAuthenticated() || !req.user) return res.sendStatus(401);
    const updates = req.body;
    try {
      const allowedFields = ["fullName", "email", "progress", "certificates", "currentCourse"];
      const updateData = {};
      for (const key of allowedFields) {
        if (updates[key] !== void 0) updateData[key] = updates[key];
      }
      console.log("[PUT /api/profile] user:", req.user, "updateData:", updateData);
      const updatedUser = await user_model_default.findByIdAndUpdate(req.user._id, updateData, { new: true }).lean();
      console.log("[PUT /api/profile] updatedUser:", updatedUser);
      if (!updatedUser) return res.status(404).json({ message: "User not found" });
      if (updatedUser && typeof updatedUser === "object" && "password" in updatedUser) delete updatedUser.password;
      res.json(updatedUser);
    } catch (err) {
      console.error("[PUT /api/profile] error:", err);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false
      }
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/mongo.ts
import mongoose2 from "mongoose";
var MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/smarttutorai";
var connectMongo = async () => {
  try {
    await mongoose2.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

// server/index.ts
import path3 from "path";
import { fileURLToPath } from "url";

// server/cors.ts
import cors from "cors";
function setupCors(app2) {
  app2.use(cors({
    origin: "http://localhost:5173",
    // Update if your frontend runs elsewhere
    credentials: true
  }));
}

// server/index.ts
var app = express2();
setupCors(app);
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  await connectMongo();
  const server = await registerRoutes(app);
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api") && !req.path.startsWith("/public") && !req.path.includes(".")) {
      const __filename = fileURLToPath(import.meta.url);
      const __dirname = path3.dirname(__filename);
      res.sendFile(path3.join(__dirname, "../dist/public/index.html"));
    } else {
      next();
    }
  });
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = 5e3;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
