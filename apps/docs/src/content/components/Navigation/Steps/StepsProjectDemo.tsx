import { useEffect, useRef, useState } from 'react';
import { Button, Card, Form, FormField, Input, Steps } from '@dreadnought/ui/react';

const steps = [
  { id: 'team', title: 'Команда и проект' },
  { id: 'details', title: 'Детали заявки' },
  { id: 'review', title: 'Проверка и отправка' },
];
const fields = [
  { name: 'team', label: 'Команда', step: 1 },
  { name: 'project', label: 'Проект', step: 1 },
  { name: 'purpose', label: 'Цель заявки', step: 2 },
] as const;
const initialValues = { team: '', project: '', purpose: '' };

export function StepsProjectDemo() {
  const [values, setValues] = useState(initialValues);
  const [current, setCurrent] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);

  useEffect(() => {
    if (focusHeading.current) {
      focusHeading.current = false;
      heading.current?.focus();
    }
  }, [current, submitted]);

  function goTo(step: number) {
    focusHeading.current = true;
    setCurrent(step);
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {!submitted && (
        <Steps
          aria-label="Этапы заявки"
          current={current}
          items={steps.map((step, index) => ({ ...step, disabled: index + 1 > current }))}
          onChange={goTo}
        />
      )}
      <Card
        size="compact"
        title={
          <h4 ref={heading} tabIndex={-1} style={{ margin: 0, width: 'fit-content' }}>
            {submitted ? 'Заявка отправлена' : steps[current - 1].title}
          </h4>
        }
      >
        {submitted ? (
          <>
            <p>Заявка на проект «{values.project.trim()}» принята в демо.</p>
            <Button
              variant="outlined"
              onClick={() => {
                setValues(initialValues);
                goTo(1);
                setSubmitted(false);
              }}
            >
              Создать новую заявку
            </Button>
          </>
        ) : (
          <Form
            onSubmit={(event) => {
              event.preventDefault();
              if (current < steps.length) {
                goTo(current + 1);
              } else {
                focusHeading.current = true;
                setSubmitted(true);
              }
            }}
          >
            {current === steps.length ? (
              <dl style={{ display: 'grid', gap: 12, marginBlockStart: 0 }}>
                {fields.map(({ name, label }) => (
                  <div key={name}>
                    <dt style={{ color: 'var(--dreadnought-color-text-placeholder)' }}>{label}</dt>
                    <dd style={{ margin: 0, overflowWrap: 'anywhere' }}>{values[name].trim()}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              fields
                .filter((field) => field.step === current)
                .map(({ name, label }) => (
                  <FormField key={name} label={label} required>
                    {(props) => (
                      <Input
                        {...props}
                        name={name}
                        required
                        pattern={'.*\\S.*'}
                        value={values[name]}
                        onChange={(event) => {
                          const value = event.currentTarget.value;
                          setValues((draft) => ({ ...draft, [name]: value }));
                        }}
                      />
                    )}
                  </FormField>
                ))
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {current > 1 && (
                <Button type="button" variant="outlined" onClick={() => goTo(current - 1)}>
                  Назад
                </Button>
              )}
              <Button type="submit">{current < steps.length ? 'Далее' : 'Отправить заявку'}</Button>
            </div>
          </Form>
        )}
      </Card>
    </div>
  );
}
