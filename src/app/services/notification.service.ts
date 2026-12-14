import { Injectable, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private readonly action: string = 'X';

  private readonly snackBar = inject(MatSnackBar);

  public openErrorNotification(message: string) {
    this.snackBar.open(message, this.action, this.createConfig(5000, 'snack-bar-error'));
  }

  private createConfig(
    duration: number, 
    panelClass: string
  ): MatSnackBarConfig {
    return {
      verticalPosition: 'bottom' as const,
      horizontalPosition: 'center' as const,
      duration: duration,
      panelClass: panelClass
    };
  }

}
