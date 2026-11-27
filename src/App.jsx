import { useState } from 'react';
import { Box, Container, Flex, Heading } from '@chakra-ui/react';
import { ColorModeSwitch } from './components/ColorModeSwitch';
import { RecipeListPage } from './pages/RecipeListPage';
import { RecipePage } from './pages/RecipePage';

export const App = () => {
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    const selectRecipe = (recipe) => {
        setSelectedRecipe(recipe);
        window.scrollTo({ top: 0 });
    };

    return (
        <Box minH="100vh">
            <Container maxW="6xl" py={6}>
                <Flex justify="space-between" align="center" wrap="wrap" gap={4} mb={6}>
                    <Heading as="h1" size="2xl">
                        Winc Recipe Checker
                    </Heading>
                    <ColorModeSwitch />
                </Flex>

                {selectedRecipe ? (
                    <RecipePage recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
                ) : (
                    <RecipeListPage onSelect={selectRecipe} />
                )}
            </Container>
        </Box>
    );
};
