import { Badge, Box, Button, Heading, Image, List, SimpleGrid, Stack, Text, Wrap } from '@chakra-ui/react';

const nutrientKeys = ['ENERC_KCAL', 'PROCNT', 'FAT', 'CHOCDF', 'CHOLE', 'NA'];

export const RecipePage = ({ recipe, onBack }) => {
    return (
        <Stack gap={6}>
            <Button alignSelf="flex-start" variant="outline" onClick={onBack}>
                ← Back to recipes
            </Button>

            <Image src={recipe.image} alt={recipe.label} maxH="400px" w="100%" objectFit="cover" borderRadius="md" />

            <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
                <Stack gap={3}>
                    <Text fontSize="sm" color="fg.muted" textTransform="uppercase">
                        {recipe.mealType.join(', ')}
                    </Text>
                    <Heading as="h2" size="xl">
                        {recipe.label}
                    </Heading>
                    <Text>Dish: {recipe.dishType.join(', ')}</Text>
                    <Text>Total cooking time: {recipe.totalTime > 0 ? `${recipe.totalTime} minutes` : 'N/A'}</Text>
                    <Text>Servings: {recipe.yield}</Text>

                    <Heading as="h3" size="md">
                        Ingredients
                    </Heading>
                    <List.Root ps={5}>
                        {recipe.ingredientLines.map((line, index) => (
                            <List.Item key={`${line}-${index}`}>{line}</List.Item>
                        ))}
                    </List.Root>
                </Stack>

                <Stack gap={3}>
                    <Heading as="h3" size="md">
                        Health labels
                    </Heading>
                    <Wrap gap={1}>
                        {recipe.healthLabels.map((label) => (
                            <Badge key={label} colorPalette="purple">
                                {label}
                            </Badge>
                        ))}
                    </Wrap>

                    <Heading as="h3" size="md">
                        Diet
                    </Heading>
                    {recipe.dietLabels.length > 0 ? (
                        <Wrap gap={1}>
                            {recipe.dietLabels.map((label) => (
                                <Badge key={label} colorPalette="green">
                                    {label}
                                </Badge>
                            ))}
                        </Wrap>
                    ) : (
                        <Text>None</Text>
                    )}

                    <Heading as="h3" size="md">
                        Cautions
                    </Heading>
                    {recipe.cautions.length > 0 ? (
                        <Wrap gap={1}>
                            {recipe.cautions.map((caution) => (
                                <Badge key={caution} colorPalette="red">
                                    {caution}
                                </Badge>
                            ))}
                        </Wrap>
                    ) : (
                        <Text>None</Text>
                    )}

                    <Heading as="h3" size="md">
                        Total nutrients
                    </Heading>
                    <SimpleGrid columns={{ base: 2, sm: 3 }} gap={3}>
                        {nutrientKeys.map((key) => {
                            const nutrient = recipe.totalNutrients[key];
                            return (
                                <Box key={key}>
                                    <Text fontWeight="bold">
                                        {Math.round(nutrient.quantity)} {nutrient.unit}
                                    </Text>
                                    <Text fontSize="sm">{nutrient.label}</Text>
                                </Box>
                            );
                        })}
                    </SimpleGrid>
                </Stack>
            </SimpleGrid>
        </Stack>
    );
};
