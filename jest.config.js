module.exports = {
  testEnvironment: 'node',
  collectCoverage: true,

  // 🔴 HANYA FILE YANG DINILAI
  collectCoverageFrom: [
    "src/models/**/*.js",
    "src/repositories/**/*.js",
    "src/controllers/**/*.js",

    // ❌ EXCLUDE YANG TIDAK DINILAI
    "!src/models/Task.js",
    "!src/controllers/UserController.js",
    "!src/services/**",
    "!src/utils/**",
    "!src/views/**",
    "!src/app.js"
  ],

  // ❌ EXCLUDE TEST & HELPER
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/tests/",
    "test-helpers.js"
  ],

  // 🎯 COVERAGE SESUAI TABEL
  coverageThreshold: {
    global: {
      statements: 25,
      branches: 25,
      functions: 30,
      lines: 25,
    },

    "./src/models/EnhancedTask.js": {
      statements: 80,
      branches: 75,
      functions: 75,
      lines: 80,
    },

    "./src/models/User.js": {
      statements: 85,
      branches: 70,
      functions: 80,
      lines: 85,
    },

    "./src/repositories/TaskRepository.js": {
      statements: 50,
      branches: 40,
      functions: 50,
      lines: 50,
    },

    "./src/repositories/UserRepository.js": {
      statements: 65,
      branches: 70,
      functions: 70,
      lines: 65,
    },

    "./src/controllers/TaskController.js": {
      statements: 65,
      branches: 65,
      functions: 70,
      lines: 65,
    },
  },
};
