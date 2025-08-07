import Doctor, { type DoctorType } from "./Doctor";

type QueueType = {
  doctor: string;
  inTime: number;
};

const doctors: DoctorType[] = [
  new Doctor("Dokter A", 3),
  new Doctor("Dokter B", 4),
];

const position = 11;

/**
 *
 * @param {DoctorType[]} doctors
 * @param {number} position - patient position in the queue
 * @returns {number} return estimated waiting time in minutes
 */
function calculateQueueTime(
  doctors: Array<DoctorType>,
  position: number
): number {
  const estimatedQueueLenght = position * doctors.length;
  const allQueue = [...new Array(estimatedQueueLenght).keys()]
    .reduce((curQueue: QueueType[], timeMultiplier: number) => {
      return [
        ...curQueue,
        ...doctors.map((doctor) => ({
          doctor: doctor.name,
          inTime: timeMultiplier * doctor.consultationTime,
        })),
      ];
    }, [])
    .sort((a, b) => a.inTime - b.inTime);

  const patientQueue = allQueue[position - 1];
  // console.log(allQueue);
  // console.log(patientQueue);
  return patientQueue.inTime;
}

const waitingTime = calculateQueueTime(doctors, position);
console.log("Your estimated waiting time is:", waitingTime, "minutes");
