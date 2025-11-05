import { AlertController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.page.html',
  styleUrls: ['./about-us.page.scss'],
})
export class AboutUsPage implements OnInit {
  constructor(private alertCtrl: AlertController) {}

  async presentAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Message Sent',
      message:
        'Your message has been sent successfully. We will get back to you soon.',
      buttons: ['OK'],
    });

    await alert.present();
  }

  ngOnInit() {}
}
