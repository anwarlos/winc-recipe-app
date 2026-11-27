import { useState } from 'react';
import { Field, Input, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { data } from '../utils/data';
import { RecipeCard } from '../components/RecipeCard';

export const RecipeListPage = ({ onSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const recipes = data.hits.map((hit) => hit.recipe);
    const search = searchTerm.trim().toLowerCase();

    const matchingRecipes = recipes.filter(
        (recipe) =>
            recipe.label.toLowerCase().includes(search) ||
            recipe.healthLabels.some((label) => label.toLowerCase().includes(search))
    );

    return (
        <Stack gap={6}>
            <Field.Root>
                <Field.Label>Search recipes</Field.Label>
                <Input
                    placeholder="Search by name or health label, e.g. vegan"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
            </Field.Root>

            {matchingRecipes.length === 0 && <Text>No recipes found.</Text>}

            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={6}>
                {matchingRecipes.map((recipe) => (
                    <RecipeCard key={recipe.label} recipe={recipe} onSelect={onSelect} />
                ))}
            </SimpleGrid>
        </Stack>
    );
};
