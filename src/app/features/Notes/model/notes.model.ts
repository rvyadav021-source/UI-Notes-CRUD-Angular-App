export interface Note {
    id: number;
    title: string;
    content: string;
    priority: 'low' | 'medium' | 'high';
}