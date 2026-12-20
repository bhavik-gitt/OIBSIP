export async function getAllPizzas(database) {
  const pizzas = await database
    .collection('practice_pizzas')
    .find({})
    .toArray()

  return pizzas
}