import { useState } from 'react';
import { Avatar, Button, Table } from '@dreadnought/ui/react';

export function AvatarTableDemo() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Button variant="secondary" onClick={() => setBroken(!broken)}>
        {broken ? 'Вернуть изображение' : 'Показать ошибку загрузки'}
      </Button>
      <Table
        aria-label="Команды проекта"
        rowKey="id"
        pagination={false}
        bordered
        dataSource={[{ id: 1, name: 'Горный клуб' }]}
        columns={[
          {
            key: 'team',
            title: 'Команда',
            render: (_, team) => (
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar
                  decorative
                  shape="square"
                  size="compact"
                  name={team.name}
                  src={broken ? 'data:image/png;base64,AA==' : '/markdown-upload-demo.svg'}
                />
                {team.name}
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
