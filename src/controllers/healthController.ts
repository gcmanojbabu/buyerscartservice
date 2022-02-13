import { Request, Response, NextFunction } from 'express';
// import statusMessage from '../helpers/statusMessage';



export function healthStatus(req: Request, res: Response, next: NextFunction) {
    console.log('inside healthController');

    res.status(200).send({ message: 'Identity Service health is good!' });
}
