import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../models/post';
import { UuidService } from '../../service/uuid.service';
import { PostService } from '../../service/post.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  isInEditMode: boolean = false

  data!: Ipost
  @ViewChild('formRef') formRef!: NgForm
  constructor(private _uuidService: UuidService,
    private _snackabar: SnackbarService,
    private _postService: PostService,
    private _matDailog: MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) getPost: Ipost

  ) { this.data = getPost }

  ngOnInit(): void {
    this.patchData()
  }
  onClose() {
    this._matDailog.close()
  }

  onAddPost() {
    let obj: Ipost = {
      ...this.formRef.value,
      Id: this._uuidService.uuid()
    }
    console.log(obj);
    this._postService.addPost(obj);
    this.formRef.reset()
    this._matDailog.close()
    this._snackabar.snackBar('The new post is added successfully!!!')

  }


  patchData() {
    if (this.data) {
      this.isInEditMode = true
      setTimeout(() => {
        this.formRef.form.patchValue(this.data)
      }, 0);

    }
  }

  onUpdate() {
    if (this.formRef.valid) {
      let updated_obj = {
        ...this.formRef.value, 
        id: this.data.id
      }
      console.log(updated_obj);
      
      this._postService.updatePost(updated_obj).subscribe({
        next: res => {
        console.log(this.data);
                  
          this._snackabar.snackBar(`The post is updated successfully`)
          this.formRef.reset()
          this.isInEditMode = false
          this._matDailog.close()
        },

        error: err => {
          console.log(err);
          this._snackabar.snackBar(err)

        }

      })
    }

  }


}
