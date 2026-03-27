import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { Typography, Paper } from '@mui/material';
import { useTodoContext } from '../../context/TodoContext';

export default function RecentTodos() {
  const { state } = useTodoContext();

  const recentTodos = [...state.todos]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  if (recentTodos.length === 0) {
    return (
      <Typography color='text.secondary' textAlign='center' sx={{ mt: 4 }}>
        Brak ostatnich zadań.
      </Typography>
    );
  }

  return (
    <Paper variant='outlined' sx={{ mt: 3, p: 2 }}>
      <Typography variant='h6' sx={{ mb: 1 }}>
        Ostatnie zadania
      </Typography>
      <Timeline position='alternate'>
        {recentTodos.map((todo, idx) => (
          <TimelineItem key={todo.id}>
            <TimelineSeparator>
              <TimelineDot color={todo.completed ? 'success' : 'primary'} />
              {idx < recentTodos.length - 1 && <TimelineConnector />}
            </TimelineSeparator>
            <TimelineContent>
              <Typography
                variant='body2'
                sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
              >
                {todo.title}
              </Typography>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Paper>
  );
}
