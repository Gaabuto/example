import React from 'react';
import { Table, Tag, Switch, Space, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';

const { Text, Link } = Typography;

interface Job {
  id: number;
  title: string;
  company: string;
  email: string;
  deadline: string;
  salary: string;
  status: boolean; // true = ON, false = OFF
}

const JobTable: React.FC = () => {
  // Dữ liệu cứng (sau này thay bằng fetch từ db.json)
  const [jobs] = React.useState<Job[]>([
    { id: 1, title: 'Full-stack Developer', company: 'FPT Software', email: 'victorkeangtqo@gmail.com', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 2, title: 'Full-stack Developer', company: 'FPT Software', email: 'quachdangkhoadq@gmail.com', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 3, title: 'Full-stack Developer', company: 'CMC Global', email: 'llong.nov@gmail.com', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 4, title: 'Full-stack Developer', company: 'CMC Global', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 5, title: 'Data Engineer', company: 'FPT Software', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 6, title: 'Tech Lead', company: 'FPT Software', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: true },
    { id: 7, title: 'Project Management', company: 'FPT Software', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 8, title: 'Backend Developer', company: 'CMC Global', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 9, title: 'Backend Developer', company: 'SotaTek', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
    { id: 10, title: 'Backend Developer', company: 'SotaTek', email: 'luctran1089@gmail.comm', deadline: '11/08/2001', salary: '$20,000 - $25,000', status: false },
  ]);

  // Nếu muốn lấy dữ liệu từ db.json (ví dụ dùng json-server)
  // Uncomment đoạn dưới khi cần:
  /*
  const [jobs, setJobs] = React.useState<Job[]>([]);
  
  React.useEffect(() => {
    fetch('http://localhost:3000/jobs')
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);
  */

  const columns: ColumnsType<Job> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 60,
      align: 'center' as const,
    },
    {
      title: 'Tên công việc',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Công ty',
      dataIndex: 'company',
      key: 'company',
    },
    {
      title: 'Email liên hệ',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => <Text copyable>{email}</Text>,
    },
    {
      title: 'Thời hạn ứng tuyển',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 150,
      align: 'center' as const,
    },
    {
      title: 'Khoảng lương',
      dataIndex: 'salary',
      key: 'salary',
      width: 160,
    },
    {
      title: 'Trạng thái',
      key: 'status',
      width: 100,
      align: 'center' as const,
      render: (_, record) => (
        <Switch
          checked={record.status}
          checkedChildren="ON"
          unCheckedChildren="OFF"
          style={{
            backgroundColor: record.status ? '#52c41a' : '#d9d9d9',
          }}
          disabled // Chỉ hiển thị, không cho toggle (nếu muốn toggle thì bỏ disabled và thêm onChange)
        />
      ),
    },
    {
      title: 'Chi tiết thông tin',
      key: 'action',
      width: 120,
      align: 'center' as const,
      render: () => (
        <Link href="#" style={{ color: '#1890ff' }}>
          Truy cập
        </Link>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Table
        columns={columns}
        dataSource={jobs}
        rowKey="id"
        pagination={false}
        bordered
        style={{ background: '#fff' }}
        rowHoverable
        title={() => <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Danh sách việc làm</div>}
      />
    </div>
  );
};

export default JobTable;