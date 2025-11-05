import { Injectable } from '@angular/core';
import { Food } from '../models/food.model';

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  getFoods(): Food[] {
    return [
      {
        id: 1,
        title: 'Belgian Waffle',
        price: 100,
        image: 'assets/images/b1.png',
        description:
          'The batter, typically made from a mixture of flour, eggs, milk, and baking powder, is poured into a waffle iron, where it cooks and crisps up into a distinctive waffle shape. Nutritional Information: Calories: 218 kcal',
      },
      {
        id: 2,
        title: 'Omurice',
        price: 200,
        image: 'assets/images/b2.png',
        description:
          'Omurice is a beloved Japanese dish that combines elements of Western omelettes with Japanese fried rice.Omurice consists of fried rice seasoned with ketchup and various ingredients such as vegetables, meat (often chicken or pork), and sometimes mushrooms. Nutritional Facts Calories: 300 kcal',
      },
      {
        id: 3,
        title: 'Salmon lemon and dill sauce',
        price: 300,
        image: 'assets/images/dill.png',
        description:
          'Salmon with lemon and dill sauce is a delicious and healthy dish that is packed with nutrients. Nutritional Facts Calories: 350 kcal',
      },
      {
        id: 4,
        title: 'Beef Bourguignon',
        price: 350,
        image: 'assets/images/beef.png',
        description:
          'Beef bourguignon is a classic French beef stew braised in red wine, beef broth, and vegetables. It is typically made with chuck roast, which is a tough but flavorful cut of beef. Nutritional Facts Calories: 356 kcal',
      },
      {
        id: 5,
        title: 'Grilled Blackened Shrimp Tacos',
        price: 250,
        image: 'assets/images/tacos.png',
        description:
          'Grilled blackened shrimp tacos are a delicious and healthy meal option that is packed with protein and flavor. Nutritional Facts Calories: 286 kcal',
      },
      {
        id: 6,
        title: 'Chicken Pasta Primavera',
        price: 230,
        image: 'assets/images/pagkain.png',
        description:
          'Chicken Pasta Primavera is a light and refreshing dish made with tender chicken breast, colorful vegetables, and a flavorful light sauce. Its a great meal for a healthy lunch or dinner. Nutritional Facts Calories: 451 kcal',
      },

      {
        id: 7,
        title: 'Salted Caramel Cheesecake',
        price: 180,
        image: 'assets/images/ceyk.png',
        description:
          'Salted Caramel Cheesecake is a rich and decadent dessert that is made with a buttery graham cracker crust, a creamy cheesecake filling, and a sweet and salty caramel sauce. Nutritional Facts Calories: 448 kcal',
      },

      {
        id: 8,
        title: 'Mango Sticky Rice',
        price: 120,
        image: 'assets/images/mango.png',
        description:
          'A Thai dessert featuring sweet glutinous rice cooked in coconut milk, served with slices of ripe mango and sweetened condensed milk',
      },
    ];
  }

  getFood(id: number) {
    return this.getFoods().find((food) => food.id === id);
  }
}
