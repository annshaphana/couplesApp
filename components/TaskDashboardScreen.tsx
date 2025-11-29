import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type PlanTask = {
  title: string;
  subtitle: string;
  time?: string;
};

type TimelineTask = {
  title: string;
  due: string;
  meta?: string;
};

type ExpenseItem = {
  title: string;
  due: string;
  amount: string;
};

const initialPlanTasks: PlanTask[] = [
  { title: 'Plan Date Night', subtitle: 'Research restaurants downtown', time: '8:30 PM' },
  { title: 'Pay Rent', subtitle: 'Transfer to landlord downtown' },
  { title: 'Call Mom', subtitle: 'Wish her happy birthday' },
];

const initialTimelineTasks: TimelineTask[] = [
  { title: 'Our Rent Stda', due: 'Today, 6:30 PM' },
  { title: 'Sad, Yod', due: 'Today' },
  { title: 'Fri, Aug 15', due: 'Today', meta: 'Sun, Aug 18' },
];

const initialExpenses: ExpenseItem[] = [{ title: 'Movie Tickets - $80.00', due: 'Due: Aug 18', amount: '$80.00' }];

const TaskDashboardScreen = () => {
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    'Plan Date Night': false,
    'Pay Rent': false,
    'Call Mom': false,
    'Our Rent Stda': false,
    'Sad, Yod': false,
    'Fri, Aug 15': false,
  });

  const toggleTask = (title: string) => {
    setCompletedTasks((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const planTasks = useMemo(() => initialPlanTasks, []);
  const timelineTasks = useMemo(() => initialTimelineTasks, []);
  const expenses = useMemo(() => initialExpenses, []);

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#9fd0ff', '#e3c9ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Tasks</Text>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addText}>+</Text>
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <HighlightCard />
          <ReminderCard />
          <Section title="Plan Tasks">
            {planTasks.map((task) => (
              <PlanTaskCard key={task.title} task={task} completed={completedTasks[task.title]} onToggle={toggleTask} />
            ))}
          </Section>
          <ActionBar />
          <Section title="">
            <View style={styles.timelineGrid}>
              {timelineTasks.map((task) => (
                <TimelineCard key={task.title} task={task} completed={completedTasks[task.title]} onToggle={toggleTask} />
              ))}
            </View>
          </Section>
          <Section title="Recent Expenses">
            {expenses.map((expense) => (
              <ExpenseCard key={expense.title} item={expense} completed={completedTasks[expense.title]} onToggle={toggleTask} />
            ))}
          </Section>
        </ScrollView>
        <BottomNav />
      </View>
    </View>
  );
};

const HighlightCard = () => (
  <View style={[styles.surface, styles.highlight]}>
    <View style={styles.cardHeader}>
      <View style={{ flex: 1 }}>
        <Text style={styles.surfaceLabel}>Grocery Shopping</Text>
        <Text style={styles.surfaceSub}>Milk, eggs, bread chicken</Text>
        <Text style={styles.surfaceMeta}>Due: Today, 6:00 PM</Text>
      </View>
      <View style={styles.checkMark} />
    </View>
  </View>
);

const ReminderCard = () => (
  <View style={[styles.surface, styles.reminder]}>
    <Text style={[styles.surfaceLabel, { marginBottom: 8 }]}>
      Anna: Don’t forget yo’ water to plants: Found new coffee plants
    </Text>
    <AvatarStack />
  </View>
);

const PlanTaskCard = ({
  task,
  completed,
  onToggle,
}: {
  task: PlanTask;
  completed?: boolean;
  onToggle: (title: string) => void;
}) => {
  const { title, subtitle, time } = task;
  return (
    <TouchableOpacity style={[styles.planRow, completed && styles.planRowDone]} onPress={() => onToggle(title)}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.planTitle, completed && styles.doneText]}>{title}</Text>
        <Text style={[styles.planSub, completed && styles.doneSub]}>{subtitle}</Text>
      </View>
      <View style={[styles.circle, completed && styles.circleDone]} />
      {time ? <Text style={[styles.planTime, completed && styles.doneMeta]}>{time}</Text> : null}
    </TouchableOpacity>
  );
};

const TimelineCard = ({
  task,
  completed,
  onToggle,
}: {
  task: TimelineTask;
  completed?: boolean;
  onToggle: (title: string) => void;
}) => {
  const { title, due, meta } = task;
  return (
    <TouchableOpacity style={[styles.timelineCard, completed && styles.planRowDone]} onPress={() => onToggle(title)}>
      <Text style={[styles.timelineTitle, completed && styles.doneText]}>{title}</Text>
      <Text style={[styles.timelineDue, completed && styles.doneMeta]}>Due: {due}</Text>
      {meta ? <Text style={[styles.timelineMeta, completed && styles.doneMeta]}>{meta}</Text> : null}
      <View style={[styles.circle, { marginTop: 12 }, completed && styles.circleDone]} />
    </TouchableOpacity>
  );
};

const ExpenseCard = ({
  item,
  completed,
  onToggle,
}: {
  item: ExpenseItem;
  completed?: boolean;
  onToggle: (title: string) => void;
}) => {
  const { title, due } = item;
  return (
    <TouchableOpacity style={[styles.expenseCard, completed && styles.planRowDone]} onPress={() => onToggle(title)}>
      <View>
        <Text style={[styles.expenseTitle, completed && styles.doneText]}>{title}</Text>
        <Text style={[styles.expenseMeta, completed && styles.doneMeta]}>{due}</Text>
      </View>
      <View style={[styles.circle, completed && styles.circleDone]} />
    </TouchableOpacity>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.section}>
    {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}
    {children}
  </View>
);

const AvatarStack = () => (
  <View style={styles.avatarStack}>
    {['AN', 'JP'].map((initials) => (
      <View key={initials} style={styles.avatarBubble}>
        <Text style={styles.avatarInitials}>{initials}</Text>
      </View>
    ))}
  </View>
);

const ActionBar = () => (
  <View style={styles.actionBar}>
    <TouchableOpacity style={styles.editButton}>
      <Text style={styles.editText}>Edit</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.deleteButton}>
      <Text style={styles.deleteText}>🗑</Text>
    </TouchableOpacity>
  </View>
);

const BottomNav = () => {
  const tabs = ['Tasks', 'Notes', 'Expenses', 'Chat', 'Profile'];
  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => (
        <View key={tab} style={[styles.navItem, tab === 'Tasks' && styles.activeTab]}>
          <Text style={[styles.navText, tab === 'Tasks' && styles.activeNavText]}>{tab}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f3f4ff',
  },
  card: {
    flex: 1,
    borderRadius: 40,
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.75)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  heading: { fontSize: 32, fontWeight: '700', color: '#212936' },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#5db2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: { fontSize: 30, color: '#fff', marginTop: -4 },
  scrollContent: {
    paddingBottom: 40,
    gap: 16,
  },
  surface: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  highlight: {
    backgroundColor: '#f7fbff',
    borderWidth: 1,
    borderColor: '#cfe7ff',
  },
  reminder: {
    backgroundColor: '#fef7ff',
  },
  surfaceLabel: { fontSize: 18, fontWeight: '700', color: '#111827' },
  surfaceSub: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  surfaceMeta: { fontSize: 12, color: '#94a3b8', marginTop: 6 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkMark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3cc6b6',
  },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#94a3b8', marginBottom: 8 },
  planRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 20,
    marginBottom: 12,
  },
  planRowDone: {
    opacity: 0.6,
    backgroundColor: '#edf2ff',
  },
  planTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  planSub: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  planTime: { fontSize: 12, color: '#94a3b8' },
  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#d7dde8',
  },
  circleDone: {
    borderColor: '#3cc6b6',
    backgroundColor: '#cbf2d1',
  },
  avatarStack: { flexDirection: 'row', gap: 10 },
  avatarBubble: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: '#fde68a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: { fontSize: 12, fontWeight: '700', color: '#7c3aed' },
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 8,
  },
  editButton: {
    backgroundColor: '#cbf2d1',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  editText: { fontWeight: '700', color: '#3b8f4f' },
  deleteButton: {
    backgroundColor: '#fee4d1',
    width: 48,
    height: 48,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: { fontSize: 18 },
  timelineGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timelineCard: {
    flexGrow: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  timelineTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  timelineDue: { fontSize: 12, color: '#94a3b8', marginTop: 6 },
  timelineMeta: { fontSize: 12, color: '#c084fc', marginTop: 2 },
  expenseCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
  },
  expenseTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  expenseMeta: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  doneSub: { color: '#cbd5f5', textDecorationLine: 'line-through' },
  doneMeta: { color: '#b3c0d7', textDecorationLine: 'line-through' },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 24,
    marginTop: 12,
    backgroundColor: '#f0f4ff',
  },
  navItem: { flex: 1, alignItems: 'center' },
  navText: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  activeTab: { backgroundColor: '#c7eaff', paddingVertical: 8, borderRadius: 16 },
  activeNavText: { color: '#2563eb' },
});

export default TaskDashboardScreen;


