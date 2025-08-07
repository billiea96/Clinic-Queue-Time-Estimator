/**
 * {@class} Doctor
 */
export default class Doctor {
  /**
   * Doctor's name
   */
  public readonly name: string;
  /**
   * Estimation of consultation time in minutes
   */
  public readonly consultationTime: number;

  /**
   *
   * @param name - Doctor's name
   * @param consultationTime - Estimation of consultation time in minutes
   */
  constructor(name: string, consultationTime: number) {
    this.name = name;
    this.consultationTime = consultationTime;
  }
}

export interface DoctorType {
  name: string;
  consultationTime: number;
}
