/**
 * UPDATE WORKFLOW
 * ADMIN only
 */
exports.updateWorkflow = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const { name, steps } = req.body;
    const workflow = await Workflow.findByPk(id, { transaction });
    if (!workflow) {
      await transaction.rollback();
      return res.status(404).json({ message: "Workflow not found" });
    }
    if (name) workflow.name = name;
    await workflow.save({ transaction });
    if (steps && Array.isArray(steps)) {
      await WorkflowStep.destroy({ where: { workflowId: id }, transaction });
      const stepRecords = steps.map((role, index) => ({
        workflowId: id,
        stepOrder: index + 1,
        role,
      }));
      await WorkflowStep.bulkCreate(stepRecords, { transaction });
    }
    await transaction.commit();
    res.json({ message: "Workflow updated successfully" });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
};

/**
 * DELETE WORKFLOW
 * ADMIN only
 */
exports.deleteWorkflow = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const workflow = await Workflow.findByPk(id, { transaction });
    if (!workflow) {
      await transaction.rollback();
      return res.status(404).json({ message: "Workflow not found" });
    }
    await WorkflowStep.destroy({ where: { workflowId: id }, transaction });
    await workflow.destroy({ transaction });
    await transaction.commit();
    res.json({ message: "Workflow deleted successfully" });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
};
const { sequelize, Workflow, WorkflowStep } = require("../models");

/**
 * CREATE WORKFLOW
 * ADMIN only
 */
exports.createWorkflow = async (req, res) => {
  console.log('req: ', req);
  const transaction = await sequelize.transaction();

  try {
    const { name, steps } = req.body;

    if (!name || !steps || !Array.isArray(steps) || steps.length === 0) {
      return res.status(400).json({
        message: "Workflow name and steps are required",
      });
    }

    // 1️⃣ Create workflow
    const workflow = await Workflow.create({ name }, { transaction });

    // 2️⃣ Create workflow steps
    const stepRecords = steps.map((role, index) => ({
      workflowId: workflow.id,
      stepOrder: index + 1,
      role,
    }));

    await WorkflowStep.bulkCreate(stepRecords, { transaction });

    // 3️⃣ Commit transaction
    await transaction.commit();

    res.status(201).json({
      message: "Workflow created successfully",
      workflowId: workflow.id,
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
};

/**
 * GET ALL WORKFLOWS
 */
exports.getWorkflows = async (req, res) => {
  try {
    const workflows = await Workflow.findAll({
      include: {
        model: WorkflowStep,
        as: "steps",
        order: [["stepOrder", "ASC"]],
      },
    });

    res.json(workflows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
