import { TestBed } from '@angular/core/testing';
import { AlertsService } from './alerts.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../components/snackBar/snackBar.component';
import { OPTIONS_DEFAULT_ALERTS } from '../shared/constants';

describe('AlertsService', () => {
    let service: AlertsService;
    let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

    beforeEach(() => {
        snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['openFromComponent']);

        TestBed.configureTestingModule({
            providers: [
                AlertsService,
                { provide: MatSnackBar, useValue: snackBarSpy },
            ],
        });

        service = TestBed.inject(AlertsService);
    });

    it('should call openFromComponent with default options', () => {
        const message = 'Test alert';
        service.showAlert({ message });

        expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, {
            horizontalPosition: OPTIONS_DEFAULT_ALERTS.horizontalPosition,
            verticalPosition: OPTIONS_DEFAULT_ALERTS.verticalPosition,
            duration: OPTIONS_DEFAULT_ALERTS.duration,
            panelClass: OPTIONS_DEFAULT_ALERTS.panelClass,
            data: message,
        });
    });

    it('should show error alert with correct panelClass', () => {
        const message = 'Error occurred';
        service.showAlertError(message);

        expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, jasmine.objectContaining({
            panelClass: 'error-snackbar',
            data: message,
        }));
    });

    it('should show success alert with correct panelClass', () => {
        const message = 'Success!';
        service.showAlertSuccess(message);

        expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, jasmine.objectContaining({
            panelClass: 'success-snackbar',
            data: message,
        }));
    });
});