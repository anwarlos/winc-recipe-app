import { Badge, Card, Heading, Image, Text, Wrap } from '@chakra-ui/react';

export const RecipeCard = ({ recipe, onSelect }) => {
    const isVegan = recipe.healthLabels.includes('Vegan');
    const isVegetarian = recipe.healthLabels.includes('Vegetarian');

    return (
        <Card.Root
            overflow="hidden"
            cursor="pointer"
            role="button"
            tabIndex={0}
            onClick={() => onSelect(recipe)}
            onKeyDown={(event) => {
                // Enter and Space open the recipe, just like a real button
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(recipe);
                }
            }}
            _hover={{ shadow: 'lg' }}
        >
            <Image src={recipe.image} alt={recipe.label} h="200px" objectFit="cover" />
            <Card.Body gap={2}>
                <Text fontSize="sm" color="fg.muted" textTransform="uppercase">
                    {recipe.mealType.join(', ')}
                </Text>
                <Heading as="h2" size="md">
                    {recipe.label}
                </Heading>

                <Wrap gap={1}>
                    {isVegetarian && <Badge colorPalette="purple">Vegetarian</Badge>}
                    {isVegan && <Badge colorPalette="purple">Vegan</Badge>}
                    {recipe.dietLabels.map((label) => (
                        <Badge key={label} colorPalette="green">
                            {label}
                        </Badge>
                    ))}
                </Wrap>

                <Text fontSize="sm">Dish: {recipe.dishType.join(', ')}</Text>

                {recipe.cautions.length > 0 && (
                    <>
                        <Text fontSize="sm">Cautions:</Text>
                        <Wrap gap={1}>
                            {recipe.cautions.map((caution) => (
                                <Badge key={caution} colorPalette="red">
                                    {caution}
                                </Badge>
                            ))}
                        </Wrap>
                    </>
                )}
            </Card.Body>
        </Card.Root>
    );
};
