export interface IModule {
  moduleId: string;
  moduleKey: string;
  displayName: string;
  displayOrder: number;
  icon: string;
  url: string | null;
  children?: IModule[]; // nested child modules
}
