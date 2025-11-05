import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {
  cartItem$: Observable<CartItem[]>;
  totalAmount$: Observable<number>;
  checkoutMessage: boolean = false;
  item: CartItem;

  constructor(
    private cartService: CartService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.cartItem$ = this.cartService.getCart();
    this.totalAmount$ = this.cartService.getTotalAmount();
  }

  onIncrease(item: CartItem) {
    this.cartService.changeQty(1, item.id);
  }

  onDecrease(item: CartItem) {
    if (item.quantity === 1) {
      this.removeFromCart(item);
    } else {
      this.cartService.changeQty(-1, item.id);
    }
  }

  async;

  async removeFromCart(item: CartItem) {
    const alert = await this.alertCtrl.create({
      header: 'Remove',
      message: 'Are you sure you want to remove?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            alert.dismiss(); // Dismiss the alert after removing the item
            this.cartService.removeItem(item.id);
          },
        },
        {
          text: 'No',
        },
      ],
    });

    await alert.present();
  }
  async checkout(item: CartItem) {
    // Simulate checkout process
    this.checkoutMessage = true;
    setTimeout(() => {
      this.checkoutMessage = false;
      this.cartService.clearCart(); // Clear cart after successful checkout
    }, 2000);

    const alert = await this.alertCtrl.create({
      header: 'Checkout Successful',
      message:
        'Your transaction has been processed successfully. Please check your email for the complete recipe details.',
      buttons: [
        {
          text: 'Okay',
          handler: () => {
            // this.cartService.removeItem(item.id); // Remove the item after checkout
          },
        },
      ],
    });

    await alert.present();
  }
}
