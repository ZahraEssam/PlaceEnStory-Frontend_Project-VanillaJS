//const: to be only referance to all of عصور in my app (Single sourth of Trouth)
//object.freez to save data integrity
const Eras = object.freez(
    {
        MAMLUK: "العصر المملوكي",
        OTTOMAN: "العصر العثماني",
        AYYUBID: "العصر الأيوبي",
        FATIMID: "العصر الفاطمي",
        MODERN: "عصر أسرة محمد علي"
    }
);

export class PlaceNode{
    constructor(id, name, story, coordinates) {
        this.id=id;
        this.name=name;
        this.story=story;
        this.coordinates=coodinates;
        this.next=null;
    }
}