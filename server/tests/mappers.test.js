import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateStreakDays,
  mapEvent,
  mapNote,
  mapSubject,
  mapTask,
  mapUser,
} from '../src/utils/mappers.js';

function relativeIso(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

describe('Streak calculation & row mappers', () => {
  it('returns 0 streak when no tasks have been completed', () => {
    assert.equal(calculateStreakDays([]), 0);
  });

  it('counts consecutive completion days ending today', () => {
    const dates = [relativeIso(0), relativeIso(0), relativeIso(-1), relativeIso(-2)];
    assert.equal(calculateStreakDays(dates), 3);
  });

  it('keeps streak alive when yesterday is done but today is still pending', () => {
    const dates = [relativeIso(-1), relativeIso(-2)];
    assert.equal(calculateStreakDays(dates), 2);
  });

  it('resets streak when a day is missed before today', () => {
    const dates = [relativeIso(-2), relativeIso(-3)];
    assert.equal(calculateStreakDays(dates), 0);
  });

  it('maps database snake_case rows into frontend camelCase objects', () => {
    const user = mapUser(
      {
        id: 'u1',
        full_name: 'Aarav',
        email: 'aarav@example.com',
        course_or_class: 'Class 10',
        daily_task_goal: 5,
        theme_preference: 'light',
      },
      4
    );
    assert.deepEqual(user, {
      id: 'u1',
      fullName: 'Aarav',
      email: 'aarav@example.com',
      courseOrClass: 'Class 10',
      dailyTaskGoal: 5,
      themePreference: 'light',
      studyStreakDays: 4,
    });

    assert.deepEqual(mapSubject({ id: 's1', name: 'Maths', color_hex: '#4F46E5' }), {
      id: 's1',
      name: 'Maths',
      colorHex: '#4F46E5',
    });

    assert.equal(
      mapTask({
        id: 't1',
        subject_id: 's1',
        title: 'Ex 1',
        description: '',
        priority: 'high',
        status: 'pending',
        due_date: '2026-12-26',
        completed_date: null,
      }).dueDate,
      '2026-12-26'
    );

    assert.equal(
      mapNote({
        id: 'n1',
        subject_id: 's1',
        chapter: 'Ch 1',
        title: 'Sheet',
        content: 'Notes',
        is_pinned: true,
        updated_date: '2026-12-26',
      }).isPinned,
      true
    );

    assert.equal(
      mapEvent({
        id: 'e1',
        subject_id: null,
        title: 'Exam',
        description: '',
        event_type: 'exam',
        event_date: '2026-12-30',
        time_label: '9:00 AM',
      }).eventType,
      'exam'
    );
  });
});
