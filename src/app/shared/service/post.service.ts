import { Injectable } from '@angular/core';
import { Ipost } from '../models/post';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor() { }
  postArr: Array<Ipost> = [
    {
      id: 101,
      title: 'Angular Routing Best Practices',
      body: 'This post explains lazy loading, route guards, and wildcard routes used in enterprise Angular applications.'
    },
    {
      id: 102,
      title: 'HTTP Interceptor Usage',
      body: 'Covers how HTTP interceptors are used for adding auth tokens, handling errors, and logging API requests.'
    },
    {
      id: 103,
      title: 'State Management with RxJS',
      body: 'Describes managing application state using BehaviorSubject and Observables without external libraries.'
    }
  ];

  getFetchData(): Observable<Ipost[]> {
    return of(this.postArr)
  } // this data we have to send to the post dashboard 

  // create fun

  addPost(post: Ipost) {
    this.postArr.push(post)
  }
  // remove fun

  removePost(obj: Ipost) {
    let getIndex = this.postArr.findIndex(t => t.id == obj.id)
    this.postArr.splice(getIndex,1)
  }
// update

updatePost(obj:Ipost){
  let getIndex= this.postArr.findIndex(t => t.id==obj.id)
  this.postArr[getIndex]=obj
  return of(obj)

}

}
