import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { Ipost } from '../../models/post';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  constructor(private _postService: PostService,
    private _snackBar: SnackbarService,
    private _matDiaLog: MatDialog
  ) { }
  postArr: Array<Ipost> = []
  ngOnInit(): void {
    this.getData()
  }

  getData() {
    this._postService.getFetchData().subscribe({
      next: res => {
        console.log(res);
        this.postArr = res

      },
      error: err => {
        console.log(err);
        this._snackBar.snackBar(err)

      }
    })
  }
  ///
  onOpen() {
    const matConf = new MatDialogConfig()
    matConf.disableClose = true
    matConf.width = '400px'
    let diaLogRef = this._matDiaLog.open(PostFormComponent, matConf)


  }

}
