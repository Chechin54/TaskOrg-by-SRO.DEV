import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonTextarea, 
  IonButton, 
  IonIcon,
  ToastController 
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonCardContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonTextarea, 
    IonButton, 
    IonIcon,
    FormsModule,
    CommonModule
  ],
})
export class Tab1Page {
  taskTitle: string = '';
  taskDescription: string = '';
  showSuccessMessage: boolean = false;

  constructor(
    private taskService: TaskService,
    private toastController: ToastController
  ) {}

  addTask() {
    if (this.taskTitle.trim()) {
      this.taskService.addTask(this.taskTitle.trim(), this.taskDescription.trim());
      this.showSuccessToast();
      this.clearForm();
      this.showSuccessMessage = true;
      
      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => {
        this.showSuccessMessage = false;
      }, 3000);
    }
  }

  clearForm() {
    this.taskTitle = '';
    this.taskDescription = '';
  }

  async showSuccessToast() {
    const toast = await this.toastController.create({
      message: '¡Tarea agregada exitosamente!',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle'
    });
    toast.present();
  }
}
