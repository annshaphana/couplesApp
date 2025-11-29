import TaskDashboardScreen from 'components/TaskDashboardScreen';
import { StatusBar } from 'expo-status-bar';

import '../global.css';
import AddTaskScreen from 'components/AddTaskScreen';

export default function Index() {
  return (
    <>
      {/* <AddTaskScreen/> */}
      <TaskDashboardScreen />
      <StatusBar style="light" />
    </>
  );
}
