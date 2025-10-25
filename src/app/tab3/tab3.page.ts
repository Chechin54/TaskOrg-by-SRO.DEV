import { Component, OnInit, OnDestroy } from '@angular/core';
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
  IonButton, 
  IonIcon,
  AlertController,
  ToastController
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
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
    IonButton, 
    IonIcon,
    CommonModule
  ],
})
export class Tab3Page implements OnInit, OnDestroy {
  completedTasks: Task[] = [];
  private tasksSubscription?: Subscription;

  constructor(
    private taskService: TaskService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.loadCompletedTasks();
  }

  ngOnDestroy() {
    if (this.tasksSubscription) {
      this.tasksSubscription.unsubscribe();
    }
  }

  loadCompletedTasks() {
    this.tasksSubscription = this.taskService.getTasks().subscribe(tasks => {
      this.completedTasks = tasks.filter(task => task.completed);
    });
  }

  async markAsPending(taskId: number) {
    const task = this.completedTasks.find(t => t.id === taskId);
    if (!task) return;

    const alert = await this.alertController.create({
      header: 'Marcar como Pendiente',
      message: `¿Estás seguro de que quieres marcar como pendiente la tarea "${task.title}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Marcar Pendiente',
          handler: () => {
            this.taskService.markAsPending(taskId);
            this.showToast('Tarea marcada como pendiente', 'warning');
          }
        }
      ]
    });

    await alert.present();
  }

  async deleteTask(taskId: number) {
    const task = this.completedTasks.find(t => t.id === taskId);
    if (!task) return;

    const alert = await this.alertController.create({
      header: 'Eliminar Tarea',
      message: `¿Estás seguro de que quieres eliminar la tarea "${task.title}"? Esta acción no se puede deshacer.`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.taskService.deleteTask(taskId);
            this.showToast('Tarea eliminada', 'warning');
          }
        }
      ]
    });

    await alert.present();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color
    });
    await toast.present();
  }
}
