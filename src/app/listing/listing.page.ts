import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from '../models/category.model';
import { Food } from '../models/food.model';
import { FoodService } from '../services/food.service';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.page.html',
  styleUrls: ['./listing.page.scss'],
})
export class ListingPage implements OnInit {
  categories: Category[] = [];
  foods: Food[] = [];

  constructor(private foodService: FoodService, private router: Router) {}

  ngOnInit() {
    this.getCategories();
    this.foods = this.foodService.getFoods();
  }

  getCategories() {
    this.categories = [
      {
        id: 1,
        label: 'All',
        image: 'assets/images/icons/fork.png',
        active: true,
      },
      {
        id: 2,
        label: 'Breakfast',
        image: 'assets/images/icons/bfast.png',
        active: false,
      },
      {
        id: 3,
        label: 'Lunch',
        image: 'assets/images/icons/lunch.png',
        active: false,
      },
      {
        id: 4,
        label: 'Dinner',
        image: 'assets/images/icons/dinner.png',
        active: false,
      },

      {
        id: 5,
        label: 'Dessert',
        image: 'assets/images/icons/gelato.png',
        active: false,
      },
    ];
  }

  goToDetails(id: number) {
    this.router.navigate(['detail', id]);
  }
}
