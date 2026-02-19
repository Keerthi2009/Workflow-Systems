import { useEffect } from 'react';
import { loadWorkflows } from './workflowSlice';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';

const WorkflowList = () => {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector(state => state.workflow);

  useEffect(() => {
    console.log('workflow');
    dispatch(loadWorkflows());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Workflows</h2>
      <ul>
        {list.map(wf => (
          <li key={wf.id}>
            <strong>{wf.name}</strong> – {wf.description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WorkflowList;
