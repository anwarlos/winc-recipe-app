import { Button, Group } from '@chakra-ui/react';
import { useTheme } from 'next-themes';

const modes = [
    { value: 'system', label: 'Device' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
];

export const ColorModeSwitch = () => {
    const { theme, setTheme } = useTheme();

    return (
        <Group attached aria-label="Color mode">
            {modes.map((mode) => (
                <Button
                    key={mode.value}
                    size="sm"
                    variant={theme === mode.value ? 'solid' : 'outline'}
                    aria-pressed={theme === mode.value}
                    onClick={() => setTheme(mode.value)}
                >
                    {mode.label}
                </Button>
            ))}
        </Group>
    );
};
