export interface Workflow {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
}

export interface WorkflowInstance {
  id: string;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'REJECTED';
  current_step: number;
}
