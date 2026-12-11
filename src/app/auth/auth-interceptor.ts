import { HttpInterceptorFn } from '@angular/common/http'
import { environment } from '../../environments/environment'

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    /*ON RECUP LE TOKEN QU'ON A SET DANS LA METHODE LOGIN*/
   const token = localStorage.getItem('token')

if(token && req.url.startsWith(environment.apiUrl)){
    return next(req.clone({
        setHeaders:{
            Authorization: `Bearer ${token}`
        }
    }))
}

    return next(req)

    
}