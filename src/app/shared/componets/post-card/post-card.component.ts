import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackbar.service';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  constructor(private _matDialog: MatDialog,
    private _snackBar: SnackbarService,
    private _postService: PostService,
    private _matDiaLog: MatDialog,

  ) { }

  ngOnInit(): void {
  }
  @Input() postObj!: Ipost


  onRemove(obj: Ipost) {
    console.log(obj);
    let matConf = new MatDialogConfig()
    matConf.disableClose = true
    matConf.data = obj
    let matDiaRef = this._matDialog.open(GetConfirmComponent, matConf)
    matDiaRef.afterClosed().subscribe({
      next: res => {
        console.log(res);

        if (res) {
          //Api call
          this._postService.removePost(obj)
          this._snackBar.snackBar(`This post removed successfully`)
        }
      },
      error: err => {
        console.log(err);

      }
    })
  }

  onEdit(obj: Ipost) {
    console.log(obj);

    const diaLogConf = new MatDialogConfig()
    diaLogConf.disableClose = true
    diaLogConf.width = '400px',
      diaLogConf.data = obj
    this._matDiaLog.open(PostFormComponent, diaLogConf)


  }
}
