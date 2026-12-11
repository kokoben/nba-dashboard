import { Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppLayout from '@/layouts/AppLayout';
import Dashboard from '@/features/dashboard/views/Dashboard';
import TeamPage from '@/features/team/views/TeamPage';
import Practice from '@/features/practice/views/Practice';
import Practice2 from '@/features/practice/views/Practice2';
import Practice3 from '@/features/practice/views/Practice3';
import Practice4 from '@/features/practice/views/Practice4';
import NotFound from '@/views/NotFound';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='/teams/:teamId' element={<TeamPage />} />
          <Route path='/teams/:teamId/players/:playerId/details' element={<TeamPage />} />
          <Route path='/teams/:teamId/players/:playerId/stats' element={<TeamPage />}/>
          <Route path='/practice' element={<Practice />} />
          <Route path='/practice2' element={<Practice2 />} />
          <Route path='/practice3' element={<Practice3 />} />
          <Route path='/practice4' element={<Practice4 />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </QueryClientProvider>
  )
}

export default App;
