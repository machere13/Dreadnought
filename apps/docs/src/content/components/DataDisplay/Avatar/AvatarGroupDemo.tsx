import { Avatar } from '@dreadnought/ui/react';

const reviewers = [
  { id: 1, name: 'Анна Волкова' },
  { id: 2, name: 'Марк Соколов' },
  { id: 3, name: 'Нина Белова' },
  { id: 4, name: 'Денис Ким' },
  { id: 5, name: 'Яна Орлова' },
  { id: 6, name: 'Кирилл Серов' },
  { id: 7, name: 'Вера Ларина' },
  { id: 8, name: 'Павел Юдин' },
];

export function AvatarGroupDemo() {
  return <Avatar.Group label="Рецензенты" items={reviewers} maxCount={3} />;
}
