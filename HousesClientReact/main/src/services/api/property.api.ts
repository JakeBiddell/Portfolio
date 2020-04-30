import { Observable } from 'rxjs';

import { RequestHandler } from './requestHandler';
import { AddPropertyModel } from '../../common';

export class PropertyAPI {

    private api = new RequestHandler();

    public addProperty(model: AddPropertyModel, images: File[]): Observable<any> {
        const data = new FormData();
        data.append('data', JSON.stringify(model));
        Array.from(images).map((file, index) => {
            return data.append('file' + index, file, file.name);
        });
        return this.api.post('Properties/Add', data, { 'Content-Type': undefined })
    }

    public getPropertyThread = ():Observable<any> => this.api.get('Properties/GetThread');

}
