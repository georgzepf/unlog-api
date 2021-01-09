export default interface Repository<RecordType> {
  count(): Promise<number>;

  findByIndex(index: number): Promise<RecordType>;

  findByIdentifier(identifier: string): Promise<RecordType | undefined>;

  updateModified(record: RecordType): Promise<void>;
}
