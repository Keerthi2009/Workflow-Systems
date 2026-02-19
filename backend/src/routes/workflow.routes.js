
const express = require("express");
const router = express.Router();

const workflowController = require("../controllers/workflow.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// ADMIN only
router.post("/", auth, role("ADMIN"), workflowController.createWorkflow);
// ADMIN only - update workflow
router.put("/:id", auth, role("ADMIN"), workflowController.updateWorkflow);

// ADMIN only - delete workflow
router.delete("/:id", auth, role("ADMIN"), workflowController.deleteWorkflow);

// Any authenticated user
router.get("/", auth, workflowController.getWorkflows);

module.exports = router;
