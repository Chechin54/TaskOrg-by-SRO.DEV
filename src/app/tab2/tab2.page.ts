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
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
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
  ]
})
export class Tab2Page implements OnInit, OnDestroy {
  pendingTasks: Task[] = [];
  private tasksSubscription?: Subscription;

  constructor(
    private taskService: TaskService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.loadPendingTasks();
  }

  ngOnDestroy() {
    if (this.tasksSubscription) {
      this.tasksSubscription.unsubscribe();
    }
  }

  loadPendingTasks() {
    this.tasksSubscription = this.taskService.getTasks().subscribe(tasks => {
      this.pendingTasks = tasks.filter(task => !task.completed);
    });
  }

  async completeTask(taskId: number) {
    const task = this.pendingTasks.find(t => t.id === taskId);
    if (!task) return;

    const alert = await this.alertController.create({
      header: 'Completar Tarea',
      message: `¿Estás seguro de que quieres marcar como completada la tarea "${task.title}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Completar',
          handler: () => {
            this.taskService.completeTask(taskId);
            this.showToast('¡Tarea completada exitosamente!', 'success');
          }
        }
      ]
    });

    await alert.present();
  }

  async deleteTask(taskId: number) {
    const task = this.pendingTasks.find(t => t.id === taskId);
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
