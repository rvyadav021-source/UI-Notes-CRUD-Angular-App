import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";



@Component({
    standalone: true,
    selector: 'app-header',
    imports: [CommonModule],
        // MatTableModule, MatPaginatorModule, MatSortModule],
    template: `<header>
    <h1>Notes Application</h1>
</header>`,
})

export class headerComponent {
        
}
